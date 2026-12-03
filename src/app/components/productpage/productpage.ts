import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Productdata } from '../../serivces/productdata';
import { Addtocart } from '../../serivces/addtocart';

@Component({
  imports: [RouterLink],
  selector: 'app-productpage',
  styleUrl: './productpage.css',
  templateUrl: './productpage.html',
})
export class Productpage implements OnInit {
  private route = inject(ActivatedRoute);
  private productData = inject(Productdata)
  private addToCartService = inject(Addtocart);
  private productsData = inject(Productdata);
  products = this.productsData.products;
  quantity = 1;
  messages = this.addToCartService.messages;
  loadingProducts = this.addToCartService.loadingProducts;
  product = signal<any | null>(null);
  addToCart(id:number,qty:number){
    this.addToCartService.addTocart(id,qty);
  }

  decreaseQuantity(){
    this.quantity = Math.max(1, this.quantity - 1);
  }

  increaseQuantity(maxQuantity:number){
    this.quantity = Math.min(maxQuantity, this.quantity + 1);
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const selectedProduct = this.productData.products.find(
        product => product.id === id
    );

    this.product.set(selectedProduct ?? null);
  }

}
