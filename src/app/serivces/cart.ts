import { computed, HostListener, Injectable, signal } from '@angular/core';

@Injectable({
    providedIn:'root'
})
export class Cart{

    drawrProducts = signal<any[]>([]);
    isOpened = signal<Boolean>(false);

    count = computed(() =>
    this.drawrProducts().reduce(
        (total, product) => total + product.cartQty,
        0
    )
    
    );
    cartTotal = computed(() =>
    this.drawrProducts().reduce(
        (total, product) => total + (product.price * product.cartQty),
        0
        )
    );
   
    add(product: any,qty:number = 1) {
    this.drawrProducts.update(products => {

        const existingProduct = products.find(
            item => item.id === product.id
        );

        if (existingProduct) {
            return products.map(item => item.id === product.id ? {...item,cartQty:item.cartQty + qty}:item);
        } 
        else {
            return [...products, { ...product, cartQty: qty }];
        }
        
    });
      setTimeout(() => {
        this.openDrawer();
        },2000)
    }

    

    openDrawer(){
        this.isOpened.set(true);
    }

    closeDrawer(){
        this.isOpened.set(false);
    }

    removeProduct(id:number){
        this.drawrProducts.update(products =>
            products.filter(item => item.id !== id)
        );
    }

    updateQuantity(id:number,qty:number){
        if (qty < 1) return;
        this.drawrProducts.update(products => 
            products.map( 
                item => item.id === id ? {...item,cartQty:Math.min(qty, item.quantity)} : item
        )) 
    }

}
