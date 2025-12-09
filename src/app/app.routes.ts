import { Routes } from '@angular/router';
import { FormInventario } from './pages/form-inventario/form-inventario';
import { FormMovimientos } from './pages/form-movimientos/form-movimientos';
import { Home } from './pages/home/home';
import { TablaInventario } from './pages/tabla-inventario/tabla-inventario';
import { TablaMovimientos } from './pages/tabla-movimientos/tabla-movimientos';
import { TablaPedidos } from './pages/tabla-pedidos/tabla-pedidos';


import { FormPedidos } from './pages/form-pedidos/form-pedidos';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: "form-inventario", component: FormInventario },
  { path: "form-movimientos", component: FormMovimientos },
  { path: "form-pedidos", component: FormPedidos },
  { path: "home", component: Home },
  { path: "tabla-inventario", component: TablaInventario },
  { path: "tabla-movimientos", component: TablaMovimientos },
  { path: "tabla-pedidos", component: TablaPedidos }
];
