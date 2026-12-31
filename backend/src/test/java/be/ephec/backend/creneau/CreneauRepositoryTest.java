package be.ephec.backend.creneau;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class CreneauRepositoryTest {

    @Autowired
    private CreneauRepository creneauRepository;

    @Test
    void should_return_slots_sorted_by_date_and_start_time() {
        LocalDate monday = LocalDate.of(2027, 1, 18);
        LocalDate tuesday = LocalDate.of(2027, 1, 19);
        Creneau tuesdayMorning = new Creneau(tuesday, LocalTime.of(9, 0), LocalTime.of(9, 20));
        Creneau mondayEvening = new Creneau(monday, LocalTime.of(18, 0), LocalTime.of(18, 20));
        Creneau mondayMorning = new Creneau(monday, LocalTime.of(9, 0), LocalTime.of(9, 20));
        creneauRepository.saveAll(List.of(tuesdayMorning, mondayEvening, mondayMorning));

        List<Creneau> result = creneauRepository.findAllByOrderByDateAscStartTimeAsc();

        assertThat(result).containsExactly(mondayMorning, mondayEvening, tuesdayMorning);
    }
}