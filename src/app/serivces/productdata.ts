import { Injectable } from '@angular/core';

@Injectable({
    providedIn:'root'
}
)
export class Productdata {
    products = [
        {
            "id":1,
            "title":'Test1',
            "price":25,
            "compared":35,
            "currency":"$",
            "imagesrc":"https://images.pexels.com/photos/1750776/pexels-photo-1750776.jpeg",
            "quantity":10
        },
        {
            "id":2,
            "title":'Test2',
            "price":35,
            "compared":45,
            "currency":"$",
            "imagesrc":"https://images.pexels.com/photos/12513230/pexels-photo-12513230.jpeg",
            "quantity":10
        }
    ]
}
