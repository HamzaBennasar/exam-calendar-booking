import { TestBed } from '@angular/core/testing';
import { CreneauApi } from './creneau-api';

describe('CreneauApi', () => {
  let service: CreneauApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CreneauApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
