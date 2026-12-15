import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  template: '<h1>Welcome</h1><button routerLink="/products">Proceed to Products</button>'
})
export class Home {}
