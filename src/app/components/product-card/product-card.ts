import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product';

@Component({
  selector: 'product-card',
  imports: [],
  templateUrl: './product-card.html',
})
export class ProductCard {

  @Input() product!: Product;

  @Output() productEventEmitter: EventEmitter<Product> = new EventEmitter();

  addToCart(product: Product) {
    console.log(`Adding product from Cart ${this.product.name} to cart.`);
    this.productEventEmitter.emit(product);
  }

}
