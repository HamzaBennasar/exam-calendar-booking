package be.ephec.backend.creneau;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

public class CreneauServiceTest {

    private final CreneauRepository creneauRepository = mock(CreneauRepository.class);
    private final CreneauService creneauService = new CreneauService(creneauRepository);

    @Test
    void should_return_nine_slots_when_three_hours_and_twenty_minutes_each(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(18,0), LocalTime.of(21,0),
                20,false);

        long result = creneauService.countSlots(request);

        assertThat(result).isEqualTo(9);
    }

    @Test
    void should_return_eight_slots_when_extra_slot_is_added(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(18,0), LocalTime.of(21,0),
                25,true);
        long result = creneauService.countSlots(request);
        assertThat(result).isEqualTo(8);
    }

    @Test
    void should_not_add_extra_slot_when_no_time_remains(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(18,0), LocalTime.of(21,0),
                20,true);

        long result = creneauService.countSlots(request);

        assertThat(result).isEqualTo(9);
    }

    @Test
    void should_split_one_hour_into_three_slots(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(18,0), LocalTime.of(19,0),
                20,false);

        List<Creneau> result = creneauService.splitIntoSlots(request);

        assertThat(result).extracting(Creneau::getStartTime)
                .containsExactly(LocalTime.of(18,0),
                        LocalTime.of(18,20),LocalTime.of(18,40));

        assertThat(result).extracting(Creneau::getEndTime)
                .containsExactly(LocalTime.of(18,20),
                        LocalTime.of(18,40),LocalTime.of(19,0));
    }

    @Test
    void should_refuse_when_end_time_is_before_start_time(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(21,0), LocalTime.of(18,0),
                20,false);

        assertThatThrownBy(() -> creneauService.validate(request))
                .isInstanceOf(InvalidCreneauException.class)
                .hasMessage("L'heure de début doit précéder l'heure de fin.");
    }

    @Test
    void should_refuse_when_exam_duration_is_longer_than_range(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(18,0), LocalTime.of(18,30),
                60,false);

        assertThatThrownBy(() -> creneauService.validate(request))
                .isInstanceOf(InvalidCreneauException.class)
                .hasMessage("Les minutes disponibles sont inférieures à la durée de l'examen.");

    }

    @Test
    void should_refuse_when_start_time_is_in_the_past(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2020,6,9),
                LocalTime.of(18,0), LocalTime.of(21,0),
                20,false);

        assertThatThrownBy(() -> creneauService.validate(request))
                .isInstanceOf(InvalidCreneauException.class)
                .hasMessage("La date et l'heure de début doivent être dans le futur.");

    }

    @Test
    void should_refuse_when_slot_overlaps_existing_one(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(18,0), LocalTime.of(21,0),
                20,false);

        when(creneauRepository.existsByDateAndStartTimeLessThanAndEndTimeGreaterThan
                (LocalDate.of(2030,6,9),
                LocalTime.of(21,0),
                LocalTime.of(18,0)))
                .thenReturn(true);

        assertThatThrownBy(() -> creneauService.validate(request))
                .isInstanceOf(InvalidCreneauException.class)
                .hasMessage("Il existe un conflit avec un autre créneau.");
    }

    @Test
    void should_refuse_when_slots_reach_midnight(){
        NewCreneauDto request = new NewCreneauDto(LocalDate.of(2030,6,9),
                LocalTime.of(23,0), LocalTime.of(23,50),
                20,true);

        assertThatThrownBy(() -> creneauService.validate(request))
                .isInstanceOf(InvalidCreneauException.class)
                .hasMessage("Les créneaux doivent se terminer avant minuit.");

    }
}
