import { TestBed } from '@angular/core/testing';
import { Addtocart } from './addtocart';

describe('Addtocart', () => {
  let service: Addtocart;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Addtocart);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
