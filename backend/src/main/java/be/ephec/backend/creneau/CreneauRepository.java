package be.ephec.backend.creneau;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

public interface CreneauRepository extends JpaRepository<Creneau, UUID> {

    boolean existsByDateAndStartTimeLessThanAndEndTimeGreaterThan(LocalDate date, LocalTime newEndTime, LocalTime newStartTime);

}
