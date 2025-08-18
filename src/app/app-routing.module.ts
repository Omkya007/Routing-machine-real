import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { UserDashComponent } from './shared/components/user-dash/user-dash.component';
import { ProductDashComponent } from './shared/components/product-dash/product-dash.component';
import { FairsComponent } from './shared/components/fairs/fairs.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { UserFormComponent } from './shared/components/user-dash/user-form/user-form.component';
import { UserDetailsComponent } from './shared/components/user-dash/user-details/user-details.component';
import { ProdFormComponent } from './shared/components/product-dash/prod-form/prod-form.component';
import { ProdDetailsComponent } from './shared/components/product-dash/prod-details/prod-details.component';
import { FairDetailsComponent } from './shared/components/fairs/fair-details/fair-details.component';
import { AuthComponent } from './shared/components/auth/auth.component';

const routes: Routes = [
  {
    path:'',
    component:AuthComponent,

  },
  {
    path:'home',
    component:HomeComponent
  },{
    path:'users',
    component:UserDashComponent,
    children:[
      {
        path:'addUser',
        component:UserFormComponent
      },
      {
        path:':userId',
        component:UserDetailsComponent
      },
      {
        path:':userId/edit',
        component:UserFormComponent
      }
    ]
  },{
    path:'products',
    component:ProductDashComponent,
    children:[
      {
        path:'addProduct',
        component:ProdFormComponent
      },
      {
        path:':pid',
        component:ProdDetailsComponent
      },{
        path:':pid/edit',
        component:ProdFormComponent
      }
    ]
  },{
    path:'fairs',
    component:FairsComponent,
    children:[
      
       {
        path:':fairId',
        component:FairDetailsComponent
      }
    ]
  },{
    path:'**',
    component:PageNotFoundComponent
  }
 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
