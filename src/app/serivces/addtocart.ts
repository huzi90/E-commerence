import { inject, Injectable, signal } from '@angular/core';
import { Productdata } from './productdata';
import { Cart } from './cart';

@Injectable({
    providedIn:'root'
})
export class Addtocart {
    private productData = inject(Productdata);
    private cartDrawer = inject(Cart)
    loadingProducts = signal<Set<number>>(new Set());
    messages = signal<Map<number, string>>(new Map());

    addTocart(id:number,qty:number){
        const currentProduct = this.productData.products.find(product => product.id === id);
        if (!currentProduct) return;
        const exitingProduct = this.cartDrawer.drawrProducts().find(item => item.id === id);
        const totalQty = (exitingProduct?.cartQty ?? 0) + qty;
        if(totalQty > currentProduct.quantity){
           this.messages.update(current => {
                const updated = new Map(current);
                updated.set(id, 'Out of stock');
                return updated;
            });

            return;
        }
        this.messages.update(current => {
        const updated = new Map(current);
        updated.delete(id);
        return updated;
    });
        this.loadingProducts.update(current => {
            const updated = new Set(current);
            updated.add(id);
            return updated;
        });
        this.cartDrawer.add(currentProduct,qty);
        if (totalQty === currentProduct.quantity) {
            this.messages.update(current => {
                const updated = new Map(current);
                updated.set(id, 'Out of stock');
                return updated;
            });
        }
        setTimeout(() => {
            this.loadingProducts.update(current => {
                const updated = new Set(current);
                updated.delete(id);
                return updated;
            });
        }, 2000);
    }

}
