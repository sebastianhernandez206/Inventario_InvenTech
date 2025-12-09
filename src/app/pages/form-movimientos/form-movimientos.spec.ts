import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMovimientos } from './form-movimientos';

describe('FormMovimientos', () => {
  let component: FormMovimientos;
  let fixture: ComponentFixture<FormMovimientos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMovimientos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormMovimientos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
