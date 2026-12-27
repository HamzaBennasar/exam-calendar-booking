package be.ephec.backend.creneau;

import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class CreneauService {
    private final CreneauRepository creneauRepository;

    public CreneauService(CreneauRepository creneauRepository){
        this.creneauRepository = creneauRepository;
    }

    public long countSlots(NewCreneauDto request){
        long examDuration = request.examDuration();
        long availableMinutes = Duration.between(request.startTime(),request.endTime()).toMinutes();
        long slotCount = availableMinutes / examDuration;
        long remainingMinutes = availableMinutes % examDuration;

        if(request.addExtraSlot() && remainingMinutes>0){
            return slotCount +1;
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
        return creneauRepository.saveAll(splitIntoSlots(request));
    }

}
