import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
    products:any[]=[];
    constructor(private apiservice:Apiservice){}
    ngOnInit(){
        this.apiservice.getproducts().subscribe((data:any)=>{
            this.products=data
        } );
    }
    //card = Array(6);
    //title ='Flower'
    //card = [
       // {name:'Tulip',
         //image: 'https://i.pinimg.com/736x/bd/c5/11/bdc5112c0ed71512f800acde6c3de82b.jpg'
        //},
        //{name:'Rose',
         //image: 'https://i.pinimg.com/736x/f9/80/4c/f9804c485f40ee95e9eb2c022165326e.jpg'
        //},
        //{name:'Sunflower',
           // image: 'https://i.pinimg.com/736x/27/d0/39/27d039f29c68cd4127d5278733614974.jpg'
        //},
        //{name:'Daisy',
         //   image: 'https://i.pinimg.com/1200x/3f/2c/81/3f2c81738de46ed12780f64a49d6d0a9.jpg'
        //},
        //{name:'Orchid',
          //  image: 'https://i.pinimg.com/736x/6b/a1/90/6ba19095f237f211fc85d52288241e58.jpg'
        //},
        //{name:'Lily',
          //  image: 'https://i.pinimg.com/736x/d2/fd/fe/d2fdfe5df2dc230efaba2c56eb1b0696.jpg'
        //}
    //];
        }


