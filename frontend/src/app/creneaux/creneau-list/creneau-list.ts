import { Component, inject, signal } from '@angular/core';
import { Creneau } from '../creneau';
import { CreneauApi } from '../creneau-api';
import { DatePipe, SlicePipe } from '@angular/common';

@Component({
  imports: [DatePipe, SlicePipe],
  selector: 'app-creneau-list',
  styleUrl: './creneau-list.scss',
  templateUrl: './creneau-list.html',
})
export class CreneauList {
  private creneauApi = inject(CreneauApi);
  creneaux = signal<Creneau[]>([]);
  errorMessage = signal('');

  constructor() {
    this.creneauApi.getCreneaux().subscribe({
      next: (creneaux) => this.creneaux.set(creneaux),
      error: () => this.errorMessage.set('Le serveur ne répond pas. Réessayez plus tard.'),
    });
  }
}
