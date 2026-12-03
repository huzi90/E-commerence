import { Routes } from '@angular/router';
import { Page } from './page';
import { Homepage } from './components/homepage/homepage';
import { Productpage } from './components/productpage/productpage';
import { Collectionpage } from './components/collectionpage/collectionpage';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home'
    },
    {
        path: 'home',
        component: Homepage
    },
    {
        path: 'collections',
        component: Collectionpage,
    },
    {
        path: 'collections/:id',
        component: Collectionpage,
    },
    {
        path:'product/:id',
        component:Productpage
    },
    {
        path: '**',
        redirectTo: 'home'
    },
];
