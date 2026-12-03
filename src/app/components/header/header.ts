import { Component,HostListener,inject,signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { Cart } from '../../serivces/cart';

@Component({
  imports: [RouterLinkActive,RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private cart = inject(Cart);
  isSticky = signal<Boolean>(false);
   @HostListener('document:keydown.escape')
    handleEscape() {
        this.cart.closeDrawer();
    }
  constructor(private router:Router){
     this.checkUrl();
      this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.checkUrl();
      });
  }

  count = this.cart.count;
  
  checkUrl(){
      const isHome = this.router.url === '/home';
        this.isSticky.set(isHome);
  }
  openDrawer(){
    this.cart.isOpened.update(value => !value)
  }
  
}
