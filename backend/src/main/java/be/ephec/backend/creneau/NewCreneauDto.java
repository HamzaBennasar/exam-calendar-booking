package be.ephec.backend.creneau;

import java.time.LocalDate;
import java.time.LocalTime;

public record NewCreneauDto(
        LocalDate date,
        LocalTime startTime,
        LocalTime endTime,
        int examDuration,
        boolean addExtraSlot
) {
}
