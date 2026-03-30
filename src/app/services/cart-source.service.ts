import { CartItem } from '../cart-item.entity';
import { Injectable,signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartSourceService {
  /*
testMethod(){  //iniziamo lanciando un metodo prova test
  return 'ciao'
}*/
cart = signal<CartItem[]>([]);
}
