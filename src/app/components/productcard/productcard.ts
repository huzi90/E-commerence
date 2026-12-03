import { Component, inject, Input } from '@angular/core';
import { Addtocart } from '../../serivces/addtocart';
import { Productdata } from '../../serivces/productdata';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-productcard',
  styleUrl: './productcard.css',
  templateUrl: './productcard.html',
})
export class Productcard {
  private addToCartService = inject(Addtocart);
  private productData = inject(Productdata);
  @Input() products: Productdata['products'] = this.productData.products;
  quantity = 1;
  messages = this.addToCartService.messages;
  loadingProducts = this.addToCartService.loadingProducts;
addToCart(id:number,qty:number){
  this.addToCartService.addTocart(id,qty);
}
}
