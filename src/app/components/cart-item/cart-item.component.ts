import { Component, computed, input, output } from '@angular/core';
import { CartItem } from '../../cart-item.entity';
import { calcCartItem } from '../../cart-utils';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { DiscountAmountPipe } from '../../pipes/discount-amount.pipe';

@Component({
  selector: 'app-cart-item',
  imports: [FormsModule, CurrencyPipe, DiscountAmountPipe],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css',
})
export class CartItemComponent {
  item = input.required<CartItem>();//si mette in ascolto se l'input cambia

  vat = input<number>(0);

  private calcItem = computed(() => {
    return calcCartItem(this.item(), this.vat());
  });

  price = computed(() => {
    return this.calcItem().totalPrice;
  });

  discountAmount = computed(() => {
    return this.calcItem().discountAmount;
  });

  quantityChange = output<number>();//ora collego l'output: Se l'utente
                                   // cambia un dato si cambia anche in output
//Ora mi chiedo come faccio a sapere quando un dato cambia?
// in Components.html spezzo l'[(ngModel)] separando tonde e quadre

//e creo la seconda funzione per ngModel:

  updateQuantity(event: number) {
    this.quantityChange.emit(event);
  }
}