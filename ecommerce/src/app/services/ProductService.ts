import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { Cart } from '../models/cart.model';



@Service()
export class ProductService 
{
    httpClient = inject(HttpClient);
    url = "https://6b20ef098adfc6ddf4fbfd34.mockapi.io";
    cartUrl = "https://6b21aca841ba3cb43e8fe8fd.mockapi.io";


    getBags(): Observable<Product[]>{
        return this.httpClient.get<Product[]>(this.url + '/Bags');
    }

    getShoes(): Observable<Product[]>{
        return this.httpClient.get<Product[]>(this.url + '/Shoes');
    }

    getProduct(category: string, id: string): Observable<Product>{
        return this.httpClient.get<Product>(this.url+'/'+category+'/'+id);
    }

    addToCart(item: object) {
        return this.httpClient.post(this.cartUrl + '/Cart', item);
        }

    getCart(): Observable<Cart[]> {
        return this.httpClient.get<Cart[]>(this.cartUrl + '/Cart');
        }

    updateQuantity(id: string, quantity: number) {
        return this.httpClient.put(this.cartUrl + '/Cart/' + id, { quantity });
        }

    removeFromCart(id: string) {
        return this.httpClient.delete(this.cartUrl + '/Cart/' + id);
        }

}
