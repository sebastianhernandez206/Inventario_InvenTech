import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tabla-inventario',
  imports: [CommonModule, RouterModule],
  templateUrl: './tabla-inventario.html',
  styleUrl: './tabla-inventario.scss',
})
export class TablaInventario implements OnInit {
  productos: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadProductos();
  }

  loadProductos() {
    this.apiService.getProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error loading products', err)
    });
  }

  deleteProduct(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.apiService.deleteProducto(id).subscribe({
        next: () => {
          alert('Producto eliminado');
          this.loadProductos();
        },
        error: (err) => console.error('Error deleting product', err)
      });
    }
  }
}
