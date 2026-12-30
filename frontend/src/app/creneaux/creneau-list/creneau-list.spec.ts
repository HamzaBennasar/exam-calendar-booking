import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreneauList } from './creneau-list';

describe('CreneauList', () => {
  let component: CreneauList;
  let fixture: ComponentFixture<CreneauList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreneauList],
    }).compileComponents();

    fixture = TestBed.createComponent(CreneauList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
