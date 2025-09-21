import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
import { Catalog } from './catalog/catalog';
import { CartItem } from '../models/cartItem';
import { Navbar } from './navbar/navbar';
import { CartModal } from './cart-modal/cart-modal';


@Component({
  selector: 'cart-app',
  imports: [Catalog, CartModal, Navbar],
  templateUrl: './cart-app.html',
})
export class CartApp implements OnInit {


  products: Product[] = [];

  items: CartItem[] = [];

  total: number = 0;

  showCart: boolean = false;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.products = this.productService.findAll();
    this.items = JSON.parse(sessionStorage.getItem('cartItems') || '[]');
    this.calculateTotal();
  }

  addToCart(product: Product): void {
    console.log(`Product ${product.name} added to cart.`);

    const hasItem = this.items.find(item => item.product.id === product.id);
    if (hasItem) {
      this.items = this.items.map(item => {
        if (item.product.id === product.id) {
          return { ...item, quantity: item.quantity + 1 }; // Create a shallow copy of the item with updated quantity
        }
        return item;
      });
    } else {
      this.items = [...this.items, { product: { ...product }, quantity: 1 }]; // Create a shallow copy of the items array
    }
    this.calculateTotal();
    this.saveSession();
  }

  onDeleteItem(id: number): void {
    console.log(`Product with id ${id} removed from cart.`);
    this.items = this.items.filter(item => item.product.id !== id);
    this.calculateTotal();
    this.saveSession();
  }

  calculateTotal(): void {
    this.total = this.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }


  saveSession(): void {
    sessionStorage.setItem('cartItems', JSON.stringify(this.items));
  }

  toggleCart(): void {
    this.showCart = !this.showCart;
  }
}
