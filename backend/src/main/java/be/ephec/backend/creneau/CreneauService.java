package be.ephec.backend.creneau;

import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class CreneauService {
    private final CreneauRepository creneauRepository;

    public CreneauService(CreneauRepository creneauRepository){
        this.creneauRepository = creneauRepository;
    }

    public List<Creneau> getCreneaux() {
        return creneauRepository.findAllByOrderByDateAscStartTimeAsc();
    }

    public long availableMinutes(NewCreneauDto request) {
        return Duration.between(request.startTime(), request.endTime()).toMinutes();
    }

    public long countSlots(NewCreneauDto request) {
        long examDuration = request.examDuration();
        long availableMinutes = availableMinutes(request);
        long slotCount = availableMinutes / examDuration;
        long remainingMinutes = availableMinutes % examDuration;

        if (request.addExtraSlot() && remainingMinutes > 0) {
            return slotCount + 1;
        }
        return slotCount;
    }

    public List<Creneau> splitIntoSlots(NewCreneauDto request){
        List<Creneau> creneauList = new ArrayList<>();
        LocalTime slotStart = request.startTime();
        for(int i = 0; i < countSlots(request);i++){
            LocalTime slotEnd = slotStart.plusMinutes(request.examDuration());
            Creneau creneau = new Creneau(request.date(),slotStart,slotEnd);
            slotStart = slotEnd;
            creneauList.add(creneau);
        }
        return creneauList;
    }

    public List<Creneau> createCreneaux(NewCreneauDto request){
        validate(request);
        return creneauRepository.saveAll(splitIntoSlots(request));
    }

    public void validate(NewCreneauDto request) {
        if (!request.endTime().isAfter(request.startTime())) {
            throw new InvalidCreneauException("L'heure de début doit précéder l'heure de fin.");
        }
        if (request.examDuration() > availableMinutes(request)) {
            throw new InvalidCreneauException("Les minutes disponibles sont inférieures à la durée de l'examen.");
        }
        if (LocalDateTime.of(request.date(),request.startTime()).isBefore(LocalDateTime.now())){
            throw new InvalidCreneauException("La date et l'heure de début doivent être dans le futur.");
        }
        LocalTime actualEndTime = request.startTime().plusMinutes(countSlots(request)*request.examDuration());

        if(actualEndTime.isBefore(request.startTime())){
            throw new InvalidCreneauException("Les créneaux doivent se terminer avant minuit.");
        }

        boolean overlaps = creneauRepository.existsByDateAndStartTimeLessThanAndEndTimeGreaterThan
                (request.date(),actualEndTime,request.startTime());
        if(overlaps){
            throw new InvalidCreneauException("Il existe un conflit avec un autre créneau.");
        }

    }


}
