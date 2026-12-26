import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

function endTimeAfterStartTime(group: AbstractControl): ValidationErrors | null {
  const startTime = group.get('startTime')?.value;
  const endTime = group.get('endTime')?.value;

  if (startTime && endTime && endTime <= startTime) {
    return { endTimeNotAfterStartTime: true };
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
    [endTimeAfterStartTime],
  );

  createCreneau() {
    if (this.creneauForm.invalid) {
      this.creneauForm.markAllAsTouched();
      return;
    }
    console.log(this.creneauForm.value);
  }
}
