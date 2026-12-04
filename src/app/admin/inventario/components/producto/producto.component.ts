<<<<<<< HEAD
import { Component, inject } from '@angular/core';
import { ProductoService } from '../../services/producto.service';
=======
import { Component } from '@angular/core';
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a

@Component({
  selector: 'app-producto',
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css'
})
export class ProductoComponent {

<<<<<<< HEAD
  private productoService= inject(ProductoService)

  categorias: any = [
    {name: 'Ropa Dama', code: 'RD'},
    {name: 'Ropa Caballero', code: 'RC'},
    {name: 'Herramientas', code: 'He'},
    {name: 'Tecnologia', code: 'Tec'}
  ]

  cities: any = [
    {name: "New York", code: "NY"},
    {name: "Roma", code: "RM"},
    {name: 'London', code: 'LDN'},
    {name: 'Paris', code: 'PRS'}
  ]

  products: any[] = [];
  cols: any[] = [];

  constructor(){
    this.productoService.funListar().subscribe(
      (res:any)=>{
        this.products=res.data
      }
    )
  };

  openNew(){

  }

  editProduct(product: any){

  }

  deleteProduct(product: any){

  }

=======
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a
}
