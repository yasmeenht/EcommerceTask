import { Component, inject, OnInit, signal } from '@angular/core';import { ProductService } from '../services/ProductService';
import { Product } from '../models/product.model';


@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})


export class Products implements OnInit
{
  ngOnInit(): void {
    this.getBags();
    this.getShoes();
  }



search = '';
color = '';
minPrice = 0;
maxPrice: number | null = null;
available = false;
discounted = false;
sort = '';


filterProducts(products: Product[]) {

  let result = [...products];

  if (this.search != '') {
    result = result.filter(p => p.name.toLowerCase().includes(this.search.toLowerCase()));
  }

  if (this.color != '') {
    result = result.filter(p => p.color == this.color);
  }

  if (this.minPrice != null) {
    result = result.filter(p => p.price >= this.minPrice);
  }

  if (this.maxPrice != null) {
    const max = this.maxPrice;
    result = result.filter(p => p.price <= max);
  }

  if (this.available) {
    result = result.filter(p => p.isAvailable);
  }

  if (this.discounted) {
    result = result.filter(p => p.discount > 0);
  }

  if (this.sort == 'low') {
    result.sort((a, b) => a.price - b.price);
  }

  if (this.sort == 'high') {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}





  bags = signal<Product[]>([]);
  products = inject(ProductService);
  getBags(){
    this.products.getBags().subscribe(data => {
      this.bags.set(data);
      console.log(data);
    });
  }

  shoes = signal<Product[]>([]);
  getShoes(){
    this.products.getShoes().subscribe(data => {
      this.shoes.set(data);
      console.log(data);
    })
  }
}
