import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { MessageCardComponent } from './message-card/message-card.component';
import { BadgeComponent } from './badge/badge.component';

@NgModule({
  declarations: [AppComponent, MessageCardComponent, BadgeComponent],
  imports: [BrowserModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
