import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { MenuBarComponent } from './components/menu-bar/menu-bar.component';

// Componentes autônomos (standalone)
import { CardComponent } from './components/card/card.component';
import { CardLabelComponent } from './components/card/card-label/card-label.component';
import { CardPricingComponent } from './components/card/card-pricing/card-pricing.component';

@NgModule({
  declarations: [
    AppComponent,
   
    MenuBarComponent
  ],
  imports: [
    BrowserModule,
    // Importe o módulo de roteamento aqui para que <router-outlet> funcione
    AppRoutingModule,
    // Componentes standalone precisam ser importados diretamente no array de imports
    CardComponent,
    CardLabelComponent,
    CardPricingComponent,
     HomeComponent,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }