import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Cart } from '../cart/cart';
import { CartItem } from '../../models/cartItem';

@Component({
  selector: 'cart-modal',
  imports: [Cart],
  templateUrl: './cart-modal.html',
})
export class CartModal {

  @Input() items: CartItem[] = [];
  @Input() total: number = 0;

  @Output() idProductEventEmitter = new EventEmitter();
  @Output() closeCartEvent = new EventEmitter();

  closeCart() {
    this.closeCartEvent.emit();
  }


  onDeleteItem(id: number) {
    console.log(`Product from cart with id ${id} removed from cart.`);
    this.idProductEventEmitter.emit(id);
  }

}
