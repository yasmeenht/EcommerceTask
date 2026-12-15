import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../services/ProductService';
import { Cart as CartItem } from '../models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: false,
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart implements OnInit {

  service = inject(ProductService);
  items = signal<CartItem[]>([]);

  ngOnInit() {
    this.getCart();
  }

  getCart() {
    this.service.getCart().subscribe(data => {
      this.items.set(data);
    });
  }

  increase(item: CartItem) {
    this.service.updateQuantity(item.id, item.quantity + 1).subscribe(() => {
      this.getCart();
    });
  }

  decrease(item: CartItem) {
    if (item.quantity > 1) {
      this.service.updateQuantity(item.id, item.quantity - 1).subscribe(() => {
        this.getCart();
      });
    }
  }

  remove(id: string) {
    this.service.removeFromCart(id).subscribe(() => {
      this.getCart();
    });
  }

  total() {
    let total = 0;

    for (let item of this.items()) {
      total += item.price * item.quantity;
    }

    return total;
  }
}