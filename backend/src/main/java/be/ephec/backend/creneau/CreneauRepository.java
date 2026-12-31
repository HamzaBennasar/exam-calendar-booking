package be.ephec.backend.creneau;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

public interface CreneauRepository extends JpaRepository<Creneau, UUID> {

    List<Creneau> findAllByOrderByDateAscStartTimeAsc();

    boolean existsByDateAndStartTimeLessThanAndEndTimeGreaterThan(LocalDate date, LocalTime newEndTime, LocalTime newStartTime);

}
