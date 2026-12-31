import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { CreneauApi } from '../creneau-api';
import { CreneauList } from './creneau-list';

describe('CreneauList', () => {
  const creneauApi = { getCreneaux: vi.fn() };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreneauList],
      providers: [{ provide: CreneauApi, useValue: creneauApi }],
    }).compileComponents();
  });

  async function pageText() {
    const fixture = TestBed.createComponent(CreneauList);
    await fixture.whenStable();
    return fixture.nativeElement.textContent;
  }

  it('should show the slots sent by the server', async () => {
    creneauApi.getCreneaux.mockReturnValue(
      of([{ id: '1', date: '2027-01-18', startTime: '18:00:00', endTime: '18:20:00' }]),
    );
    expect(await pageText()).toContain('18/01/2027 de 18:00 à 18:20');
  });

  it('should show a message when there is no slot', async () => {
    creneauApi.getCreneaux.mockReturnValue(of([]));
    expect(await pageText()).toContain('Aucun créneau pour le moment.');
  });

  it('should show an error when the server does not answer', async () => {
    creneauApi.getCreneaux.mockReturnValue(throwError(() => new Error()));
    expect(await pageText()).toContain('Le serveur ne répond pas. Réessayez plus tard.');
  });
});
