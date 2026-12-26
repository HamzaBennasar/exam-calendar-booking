import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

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
  creneauForm = new FormGroup(
    {
      date: new FormControl('', [Validators.required]),
      startTime: new FormControl('', [Validators.required]),
      endTime: new FormControl('', [Validators.required]),
      examDuration: new FormControl(20, [Validators.required, Validators.min(1)]),
    },
    [endTimeAfterStartTime, startNotInPast, durationFitsInRange],
  );

  createCreneau() {
    if (this.creneauForm.invalid) {
      this.creneauForm.markAllAsTouched();
      return;
    }
    console.log(this.creneauForm.value);
  }
}
