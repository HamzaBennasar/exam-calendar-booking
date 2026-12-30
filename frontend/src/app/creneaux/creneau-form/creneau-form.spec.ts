import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreneauForm } from './creneau-form';
import { CreneauApi } from '../creneau-api';
import { of, throwError } from 'rxjs';

describe('CreneauForm', () => {
  const creneauApi = { createCreneau: vi.fn() };
  let component: CreneauForm;
  let fixture: ComponentFixture<CreneauForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreneauForm],
      providers: [{ provide: CreneauApi, useValue: creneauApi }],
    }).compileComponents();

    fixture = TestBed.createComponent(CreneauForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return nine slots for three hours and twenty minutes each', () => {
    component.creneauForm.patchValue({ startTime: '18:00', endTime: '21:00', examDuration: 20 });
    expect(component.slotCount()).toBe(9);
  });

  it('should add one slot when extra slot is checked', () => {
    component.creneauForm.patchValue({
      startTime: '18:00',
      endTime: '21:00',
      examDuration: 25,
      addExtraSlot: true,
    });
    expect(component.slotCount()).toBe(8);
  });

  it('should refuse a duration longer than the range', () => {
    component.creneauForm.patchValue({ startTime: '18:00', endTime: '18:30', examDuration: 60 });
    expect(component.creneauForm.hasError('durationTooLong')).toBe(true);
  });

  it('should refuse end time before start time', () => {
    component.creneauForm.patchValue({ startTime: '21:00', endTime: '18:00', examDuration: 20 });
    expect(component.creneauForm.hasError('endTimeNotAfterStartTime')).toBe(true);
  });

  it('should refuse start time in the past', () => {
    component.creneauForm.patchValue({
      date: '2020-06-09',
      startTime: '18:00',
      endTime: '21:00',
      examDuration: 20,
    });
    expect(component.creneauForm.hasError('startTimeInThePast')).toBe(true);
  });

  it('should show success message when slot is created', () => {
    creneauApi.createCreneau.mockReturnValue(of(undefined));
    component.creneauForm.patchValue({
      date: '2030-06-09',
      startTime: '18:00',
      endTime: '21:00',
      examDuration: 20,
      addExtraSlot: false,
    });
    component.createCreneau();
    expect(component.successMessage()).toBe('Créneaux créés.');
  });

  it('should show error message when back refuses', () => {
    creneauApi.createCreneau.mockReturnValue(
      throwError(() => ({ error: { detail: 'Il existe un conflit avec un autre créneau.' } })),
    );
    component.creneauForm.patchValue({
      date: '2030-06-09',
      startTime: '18:00',
      endTime: '21:00',
      examDuration: 20,
      addExtraSlot: false,
    });
    component.createCreneau();
    expect(component.errorMessage()).toBe('Il existe un conflit avec un autre créneau.');
  });
});
