import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { PerfilComponent } from './components/perfil/perfil.component';
import { ClienteComponent } from './components/cliente/cliente.component';
import { LayoutComponent } from './layout/layout.component';
import { AppLayoutModule } from './layout/app.layout.module';
<<<<<<< HEAD
import { CategoriaService } from './inventario/services/categoria.service';

import { TableModule } from 'primeng/table';
import { InventarioModule } from './inventario/inventario.module';
import { ProductoComponent } from './inventario/components/producto/producto.component';
import { ProductoService } from './inventario/services/producto.service';
=======


>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a

@NgModule({
  declarations: [
    PerfilComponent,
    ClienteComponent,
    LayoutComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
<<<<<<< HEAD
    AppLayoutModule,
    TableModule,
    InventarioModule
  ],
  providers: [
    CategoriaService,
    ProductoService
=======
    AppLayoutModule
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a
  ]
})
export class AdminModule { }
