import { Component, inject } from '@angular/core';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css'
})
export class ProductoComponent {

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

}
