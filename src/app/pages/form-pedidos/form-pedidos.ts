import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-form-pedidos',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './form-pedidos.html',
  styleUrl: './form-pedidos.scss',
})
export class FormPedidos implements OnInit {
  pedidoForm: FormGroup;
  productos: any[] = [];
  proveedores: any[] = [];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router
  ) {
    this.pedidoForm = this.fb.group({
      producto: ['', Validators.required],
      proveedor: ['', Validators.required],
      cantidad: ['', [Validators.required, Validators.min(1)]]
    });

    this.loadProductos();
    this.loadProveedores();
  }

  ngOnInit(): void {
    // Calls moved to constructor
  }

  loadProductos() {
    this.apiService.getProductos().subscribe(data => this.productos = data);
  }

  loadProveedores() {
    this.apiService.getProveedores().subscribe(data => this.proveedores = data);
  }

  onSubmit() {
    if (this.pedidoForm.valid) {
      this.apiService.createPedido(this.pedidoForm.value).subscribe({
        next: (res) => {
          console.log('Pedido creado', res);
          this.router.navigate(['/tabla-pedidos']);
        },
        error: (err) => console.error('Error al crear pedido', err)
      });
    } else {
      this.pedidoForm.markAllAsTouched();
    }
  }
}
