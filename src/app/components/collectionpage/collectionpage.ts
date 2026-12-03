import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Productcard } from '../productcard/productcard';
import { Productdata } from '../../serivces/productdata';

@Component({
  imports: [Productcard, RouterLink],
  selector: 'app-collectionpage',
  styleUrl: './collectionpage.css',
  templateUrl: './collectionpage.html',
})
export class Collectionpage implements OnInit {
  private route = inject(ActivatedRoute);
  private productData = inject(Productdata);

  collections = [
    {
      id: 1,
      title: 'The everyday edit',
      description: 'Useful forms and quiet details for your daily rituals.',
      productIds: [1, 2],
      image: this.productData.products[0].imagesrc,
      featured: true,
    },
    {
      id: 2,
      title: 'Soft essentials',
      description: 'Simple pieces with an easy place in every room.',
      productIds: [2],
      image: this.productData.products[1].imagesrc,
      featured: false,
    },
    {
      id: 3,
      title: 'Objects in focus',
      description: 'A small selection of pieces worth looking at twice.',
      productIds: [1, 2],
      image: this.productData.products[0].imagesrc,
      featured: false,
    },
  ];

  selectedCollection = signal<(typeof this.collections)[number] | null>(null);
  isCollectionRoute = signal(false);
  products = computed(() => {
    const collection = this.selectedCollection();
    return collection
      ? this.productData.products.filter(product => collection.productIds.includes(product.id))
      : [];
  });

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.isCollectionRoute.set(params.has('id'));
      this.selectedCollection.set(
        this.collections.find(collection => collection.id === id) ?? null
      );
    });
  }
}
