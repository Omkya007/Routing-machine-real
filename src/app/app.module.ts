import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeComponent } from './shared/components/home/home.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { UserDashComponent } from './shared/components/user-dash/user-dash.component';
import { ProductDashComponent } from './shared/components/product-dash/product-dash.component';
import { FairsComponent } from './shared/components/fairs/fairs.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { UserDetailsComponent } from './shared/components/user-dash/user-details/user-details.component';
import { UserFormComponent } from './shared/components/user-dash/user-form/user-form.component';
import { ProdDetailsComponent } from './shared/components/product-dash/prod-details/prod-details.component';
import { ProdFormComponent } from './shared/components/product-dash/prod-form/prod-form.component';
import { MaterialModule } from './shared/material/material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FairCardComponent } from './shared/components/fairs/fair-card/fair-card.component';
import { FairDetailsComponent } from './shared/components/fairs/fair-details/fair-details.component';
import { AuthComponent } from './shared/components/auth/auth.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavbarComponent,
    UserDashComponent,
    ProductDashComponent,
    FairsComponent,
    PageNotFoundComponent,
    GetConfirmComponent,
    UserDetailsComponent,
    UserFormComponent,
    ProdDetailsComponent,
    ProdFormComponent,
    FairCardComponent,
    FairDetailsComponent,
    AuthComponent,
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MaterialModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
