import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tabla-pedidos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './tabla-pedidos.html',
  styleUrls: ['./tabla-pedidos.scss'],
})
export class TablaPedidos implements OnInit {
  pedidos: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.loadPedidos();
  }

  loadPedidos() {
    this.apiService.getPedidos().subscribe({
      next: (data) => this.pedidos = data,
      error: (err) => console.error('Error loading pedidos', err)
    });
  }

  deletePedido(id: number) {
    if (confirm('¿Estás seguro de cancelar este pedido?')) {
      this.apiService.deletePedido(id).subscribe({
        next: () => {
          alert('Pedido cancelado');
          this.loadPedidos();
        },
        error: (err) => console.error('Error cancelling pedido', err)
      });
    }
  }

  updateStatus(id: number, newStatus: string) {
    this.apiService.updatePedido(id, newStatus).subscribe({
      next: () => {
        console.log('Estado actualizado');
        // No need to reload, ngModel updates the view, but good to confirm
      },
      error: (err) => {
        console.error('Error updating status', err);
        this.loadPedidos(); // Revert on error
      }
    });
  }
}
