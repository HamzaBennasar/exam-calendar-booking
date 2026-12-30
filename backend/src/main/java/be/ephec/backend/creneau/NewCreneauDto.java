package be.ephec.backend.creneau;

import jakarta.validation.constraints.*;

import java.time.LocalDate;
import java.time.LocalTime;

public record NewCreneauDto(
        @NotNull @FutureOrPresent LocalDate date,
        @NotNull LocalTime startTime,
        @NotNull LocalTime endTime,
        @Min(1) int examDuration,
        boolean addExtraSlot
) {
}
