import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-form-inventario',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './form-inventario.html',
  styleUrl: './form-inventario.scss',
})
export class FormInventario implements OnInit {
  productForm: FormGroup;
  categorias: any[] = [];
  proveedores: any[] = [];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      nombre: ['', Validators.required],
      categoria: ['', Validators.required],
      marca: ['', Validators.required],
      proveedor: ['', Validators.required],
      precio: ['', Validators.required],
      stock: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCategorias();
    this.loadProveedores();
  }

  loadCategorias() {
    this.apiService.getCategorias().subscribe({
      next: (data) => this.categorias = data,
      error: (err) => console.error('Error loading categories', err)
    });
  }

  loadProveedores() {
    this.apiService.getProveedores().subscribe({
      next: (data) => this.proveedores = data,
      error: (err) => console.error('Error loading providers', err)
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      this.apiService.createProduct(this.productForm.value).subscribe({
        next: (res) => {
          console.log('Producto creado:', res);
          this.router.navigate(['/tabla-inventario']);
        },
        error: (err) => {
          console.error('Error al crear producto:', err);
          alert('Error al guardar el producto');
        }
      });
    } else {
      this.productForm.markAllAsTouched();
    }
  }
}
