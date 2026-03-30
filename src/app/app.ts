import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { cart } from './cart-data';
import { CartItem } from './cart-item.entity';
import { FormsModule } from '@angular/forms';
import { CartItemComponent } from './components/cart-item/cart-item.component';
import { SummaryComponent } from './components/summary/summary.component';
import { getVat } from './cart-utils';
import { CartSourceService } from './services/cart-source.service';

@Component({//è una funzione 'decoratore' che aggiunge informazioni dice: la
              // classe che verrà dopo considerarlo un 'componente'
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [
    FormsModule,
    CartItemComponent,
    SummaryComponent
  ]
})//component quindi aggiunge a classe app anche app-root, ./app.html e ./app.css




export class App {//funzione che viene considerata 'componente' 

protected cartSrv= inject(CartSourceService); //mi prendo la dipendenza da cart-sourse.service inject
protected readonly title = signal('ITS FullStack 25-26');  //con signal il
  // titolosi cambia in automatico se io cambio e salvo il codice.
  // senza signal (quindi solo con title = 'ITS FullStack 25-26';
  // non cambia quando salvo e aggiorno la pagina. QUINDI USA SEMPRE 'SIGNAL')
  items = cart;
   

protected countryCode=signal<string>('IT');

vat=computed(()=>{
  return getVat(this.countryCode());
});

/*ngOnInit(){//funzione di life circle (vengono chiamate automaticamente da angular
            // (quindi di media sono vuote e noi non dobbiamo scriverle: ma se vogliamo possiamo chiamarle))
  setInterval(()=> ----etc etc)
          }
*/


//vat=signal<number>(0.22);  //meglio come ho scritto sopra che non questo

updateItemQuantity(item: CartItem, newQuantity:number){
  const index=this.items.indexOf(item);
  const clone=structuredClone(this.items);
  clone[index].quantity = newQuantity;
  this.items=clone;
  /*item.quantity=newQuantity;
  //this.items=[...this.items];  //creo una copia dell'array identica a quello inziale per fare
                                // in modo che quando l'utente cambia un valore in input (quantità):
                                // il porgramma aggiorna summary (senza cambio un valore nell'array
                                // ma non l'oggetto stesso quindi summary non viene aggiornata)
  this.items=structuredClone(this.items); //sintassi migliore rispetto all'opzione di prima
  */
  }
}


