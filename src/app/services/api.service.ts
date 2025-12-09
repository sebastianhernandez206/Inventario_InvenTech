import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    getProductos(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/productos`);
    }

    getMovimientos(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/movimientos`);
    }

    getPedidos(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/pedidos`);
    }

    getCategorias(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/categorias`);
    }

    getProveedores(): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/proveedores`);
    }

    createProduct(product: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/productos`, product);
    }

    createPedido(pedido: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/pedidos`, pedido);
    }

    deleteProducto(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/productos/${id}`);
    }

    deletePedido(id: number): Observable<any> {
        return this.http.delete<any>(`${this.apiUrl}/pedidos/${id}`);
    }

    updatePedido(id: number, estado: string): Observable<any> {
        return this.http.put<any>(`${this.apiUrl}/pedidos/${id}`, { estado });
    }
}
