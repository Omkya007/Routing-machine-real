import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/prod';
import { UserServiceService } from '../../services/user-service.service';
import { ProdServiceService } from '../../services/prod-service.service';

@Component({
  selector: 'app-product-dash',
  templateUrl: './product-dash.component.html',
  styleUrls: ['./product-dash.component.scss']
})
export class ProductDashComponent implements OnInit {

  productArr:Array<Iproduct>=[]
  constructor(
    private _prod:ProdServiceService
  ) { }

  ngOnInit(): void {
    this.getProd()
  }

  getProd(){
    this._prod.fetchProd().subscribe({
      next:data=>{
        this.productArr=data
      },error:err=>{
        return err
      }
    })
  }

}
