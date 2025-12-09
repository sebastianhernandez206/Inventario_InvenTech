import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormInventario } from './form-inventario';

describe('FormInventario', () => {
  let component: FormInventario;
  let fixture: ComponentFixture<FormInventario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormInventario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormInventario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
