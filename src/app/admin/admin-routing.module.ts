import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PerfilComponent } from './components/perfil/perfil.component';
import { CategoriaComponent } from './inventario/components/categoria/categoria.component';
import { LayoutComponent } from './layout/layout.component';
import { AppLayoutComponent } from './layout/app.layout.component';
<<<<<<< HEAD
import { ProductoComponent } from './inventario/components/producto/producto.component';
=======
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a

const routes: Routes = [
  {
    path:"",
    component:AppLayoutComponent,
    children:[
      {
      path:"perfil",
      component:PerfilComponent
      },
      {
      path:"categoria",
      component:CategoriaComponent
<<<<<<< HEAD
      },
      {
      path:"producto",
      component:ProductoComponent
=======
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
