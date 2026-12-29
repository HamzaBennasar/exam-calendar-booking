import { Component, inject, signal } from '@angular/core';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { CreneauApi } from '../creneau-api';
import { NewCreneauRequest } from '../new-creneau-request';

function toMinutes(time: string): number {
  const timeSplit = time.split(':');
  return Number(timeSplit[0]) * 60 + Number(timeSplit[1]);
}

function endTimeAfterStartTime(group: AbstractControl): ValidationErrors | null {
  const startTime = group.get('startTime')?.value;
  const endTime = group.get('endTime')?.value;

  if (startTime && endTime && endTime <= startTime) {
    return { endTimeNotAfterStartTime: true };
  }
  return null;
}

function startNotInPast(group: AbstractControl): ValidationErrors | null {
  const now = new Date();
  const startTime = group.get('startTime')?.value;
  const date = group.get('date')?.value;
  const startDateTime = new Date(`${date}T${startTime}`);

  if (startTime && date && startDateTime < now) {
    return { startTimeInThePast: true };
  }
  return null;
}

function durationFitsInRange(group: AbstractControl): ValidationErrors | null {
  const startTime = group.get('startTime')?.value;
  const endTime = group.get('endTime')?.value;
  const examDuration = group.get('examDuration')?.value;
  const startTimeInMinutes = toMinutes(startTime);
  const endTimeInMinutes = toMinutes(endTime);
  const startEndTimeDiff = endTimeInMinutes - startTimeInMinutes;

  if (startTime && endTime && startEndTimeDiff < examDuration && startEndTimeDiff > 0) {
    return { durationTooLong: true };
  }
  return null;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-creneau-form',
  styleUrl: './creneau-form.scss',
  templateUrl: './creneau-form.html',
})
export class CreneauForm {
  private creneauApi = inject(CreneauApi);
  successMessage = signal('');
  errorMessage = signal('');
  creneauForm = new FormGroup(
    {
      date: new FormControl('', [Validators.required]),
      startTime: new FormControl('', [Validators.required]),
      endTime: new FormControl('', [Validators.required]),
      examDuration: new FormControl(20, [Validators.required, Validators.min(1)]),
      addExtraSlot: new FormControl(false),
    },
    [endTimeAfterStartTime, startNotInPast, durationFitsInRange],
  );

  createCreneau() {
    this.successMessage.set('');
    this.errorMessage.set('');
    if (this.creneauForm.invalid) {
      this.creneauForm.markAllAsTouched();
      return;
    }

    const request = this.creneauForm.getRawValue() as NewCreneauRequest;

    this.creneauApi.createCreneau(request).subscribe({
      next: () => this.successMessage.set('Créneaux créés.'),
      error: (err) =>
        this.errorMessage.set(
          err.error?.detail ?? 'Le serveur ne répond pas. Réessayez plus tard.',
        ),
    });
  }

  availableMinutes(): number {
    const startTime = this.creneauForm.controls.startTime.value;
    const endTime = this.creneauForm.controls.endTime.value;
    if (!startTime || !endTime) {
      return 0;
    }
    return toMinutes(endTime) - toMinutes(startTime);
  }
  slotCount(): number {
    const examDuration = this.creneauForm.controls.examDuration.value;
    const addExtraSlot = this.creneauForm.controls.addExtraSlot.value;
    if (!examDuration) {
      return 0;
    }
    const creneauNumber = Math.floor(this.availableMinutes() / examDuration);
    if (addExtraSlot && this.remainingMinutes()) {
      return creneauNumber + 1;
    }
    return creneauNumber;
  }

  remainingMinutes(): number {
    const examDuration = this.creneauForm.controls.examDuration.value;
    if (!examDuration) {
      return 0;
    }
    const remainingMinutes = this.availableMinutes() % examDuration;
    return remainingMinutes;
  }
}
