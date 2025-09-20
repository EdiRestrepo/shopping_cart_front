import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem } from '../../models/cartItem';

@Component({
  selector: 'cart',
  imports: [],
  templateUrl: './cart.html',
})
export class Cart {

  @Input() items: CartItem[] = [];
  @Input() total: number = 0;
  @Output() idProductEventEmitter = new EventEmitter();


  onDeleteItem(id: number) {
    console.log(`Product from cart with id ${id} removed from cart.`);
    this.idProductEventEmitter.emit(id);
  }
}
