import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoComponent } from './components/producto/producto.component';
import { CategoriaComponent } from './components/categoria/categoria.component';
<<<<<<< HEAD
import { HttpClientModule } from '@angular/common/http';

import { ReactiveFormsModule } from '@angular/forms';
import { PrimengModule } from '../../primeng/primeng.module';
=======
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a



@NgModule({
  declarations: [
    ProductoComponent,
    CategoriaComponent
<<<<<<< HEAD

  ],
  imports: [
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    PrimengModule

=======
  ],
  imports: [
    CommonModule
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a
  ]
})
export class InventarioModule { }
