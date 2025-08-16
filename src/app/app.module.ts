import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CompAComponent } from './comp-a/comp-a.component';
import { CompBComponent } from './comp-b/comp-b.component';
import { CompA2Component } from './comp-a2/comp-a2.component';
import { CompB2Component } from './comp-b2/comp-b2.component';
import { CompcComponent } from './comp-c/comp-c.component';  // ✅ Corrected name
import { CarService } from './car.service';

// ❌ REMOVE this line because services don't belong in declarations


@NgModule({
  declarations: [
    AppComponent,
    CompAComponent,
    CompBComponent,
    CompA2Component,
    CompB2Component,
    CompcComponent   // ✅ use this name exactly
  ],
  imports: [BrowserModule],
  providers: [CarService],
  bootstrap: [AppComponent]
})
export class AppModule {}
