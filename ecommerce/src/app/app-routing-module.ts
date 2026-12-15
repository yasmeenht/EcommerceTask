import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { Home } from './home/home';

const routes: Routes = [
  {path: '', component: Home},
  {path: 'products', component: Products},
  {path: 'products/:category/:id', component: ProductDetails},
  {path: 'cart', component: Cart},
  {path: 'checkout', component: Checkout}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule 
{
  
}
