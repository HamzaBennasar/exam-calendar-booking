import { Component, signal } from '@angular/core';
import { Creneau } from '../creneau';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-creneau-list',
  styleUrl: './creneau-list.scss',
  templateUrl: './creneau-list.html',
})
export class CreneauList {
  creneaux = signal<Creneau[]>([
    { id: '1', date: '2027-01-18', startTime: '18:00', endTime: '18:20' },
    { id: '2', date: '2027-01-18', startTime: '18:20', endTime: '18:40' },
    { id: '3', date: '2027-01-18', startTime: '18:40', endTime: '19:00' },
  ]);
}
