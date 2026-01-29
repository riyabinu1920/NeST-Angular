import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: any[] = [];
  constructor(private apiService: Apiservice) {}
  ngonInit() {
  this.apiService.getproducts().subscribe((data: any) => {
    this.products = data;
  });

}
}