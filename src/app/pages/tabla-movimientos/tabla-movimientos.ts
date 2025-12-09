import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-tabla-movimientos',
  imports: [CommonModule],
  templateUrl: './tabla-movimientos.html',
  styleUrl: './tabla-movimientos.scss',
})
export class TablaMovimientos implements OnInit {
  movimientos: any[] = [];

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    this.apiService.getMovimientos().subscribe({
      next: (data) => {
        this.movimientos = data;
      },
      error: (err) => {
        console.error('Error fetching movements', err);
      }
    });
  }
}
