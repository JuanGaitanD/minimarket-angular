import { mapToCanActivate, Routes } from '@angular/router';
import { MainComponent } from './estruct/main.component';
import { DashboardComponent } from './modulos/dashboard/dashboard.component';
import { ClientesComponent } from './modulos/clientes/clientes.component';
import { ProductosComponent } from './modulos/productos/productos.component';
import { VentasComponent } from './modulos/ventas/ventas.component';
import { VendedoresComponent } from './modulos/vendedores/vendedores.component';
import { LoginComponent } from './modulos/login/login.component';
import { authguard } from './guard/auth.guard';

export const routes: Routes = [
    {
        path: '', component: MainComponent, canActivate: [authguard],
        children:
        [
            {path: 'dashboard', component: DashboardComponent, canActivate: [authguard]},
            {path: 'clientes', component: ClientesComponent, canActivate: [authguard]},
            {path: 'productos', component: ProductosComponent, canActivate: [authguard]},
            {path: 'ventas', component: VentasComponent, canActivate: [authguard]},
            {path: 'vendedores', component: VendedoresComponent, canActivate: [authguard]},
            {path: '', redirectTo: 'dashboard', pathMatch: 'full'}
        ]
    },
    {path: 'login', component: LoginComponent}
];
