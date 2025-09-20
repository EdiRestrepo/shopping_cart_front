import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem } from '../../models/cartItem';

@Component({
  selector: 'navbar',
  imports: [],
  templateUrl: './navbar.html',
})
export class Navbar {

  @Input() items: CartItem[] = [];


  @Output() openCartEvent = new EventEmitter();

  openCart() {
    this.openCartEvent.emit();
  }

}
