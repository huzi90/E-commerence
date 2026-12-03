import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Productcard } from '../productcard/productcard';

@Component({
  imports: [Productcard, RouterLink],
  selector: 'app-homepage',
  styleUrl: './homepage.css',
  templateUrl: './homepage.html',
})
export class Homepage {}
