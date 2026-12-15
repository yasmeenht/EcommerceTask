import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/ProductService';
import { Product } from '../models/product.model';


@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails 
{
  route = inject(ActivatedRoute);
  service = inject(ProductService);

  product = signal<Product | null>(null);

  ngOnInit(): void {
    const category = this.route.snapshot.params['category'];
    const id = this.route.snapshot.params['id'];

    this.service.getProduct(category, id).subscribe(data => {
      this.product.set(data);
    });
  }

    quantity = 1;

    increase() {
      this.quantity++;
    }

    decrease() {
      if (this.quantity > 1) {
        this.quantity--;
      }
    }

    addToCart(item: Product) {

      const cartItem = {
        productId: item.id,
        category: this.route.snapshot.params['category'],
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: this.quantity,
        discount: item.discount
      };

      this.service.addToCart(cartItem).subscribe(() => {
        alert('Added to Cart');
      });
    }
  }

