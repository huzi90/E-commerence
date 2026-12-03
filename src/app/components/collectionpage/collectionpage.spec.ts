import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Collectionpage } from './collectionpage';

describe('Collectionpage', () => {
  let component: Collectionpage;
  let fixture: ComponentFixture<Collectionpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Collectionpage],
    }).compileComponents();

    fixture = TestBed.createComponent(Collectionpage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
