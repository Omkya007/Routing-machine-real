import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Iproduct } from '../models/prod';

@Injectable({
  providedIn: 'root'
})
export class ProdServiceService {

   products = [
  {
    pid: "123",
    pname: "iphone 14",
    pstatus: "delivered",
    canreturn: 1
  },
  {
    pid: "124",
    pname: "samsung galaxy s22",
    pstatus: "in progress",
    canreturn: 0
  },
  {
    pid: "125",
    pname: "oneplus nord ce 3",
    pstatus: "dispatched",
    canreturn: 1
  },
  {
    pid: "126",
    pname: "xiaomi redmi note 12",
    pstatus: "delivered",
    canreturn: 1
  }
];

  constructor() { }

  fetchProd():Observable<Iproduct[]>{
     return of(this.products)

  }
  fetchSingle(id:string):Observable<Iproduct>{
    let prodObj:Iproduct=this.products.find(prod=> prod.pid===id)!
    return of(prodObj)
  }

  AddProd(prodObj:Iproduct):Observable<Iproduct>{
    this.products.push(prodObj)
    return of(prodObj)


  }

  UpProd(prodObj:Iproduct):Observable<Iproduct>{
    let getIndex =this.products.findIndex(prod=> prod.pid ===prodObj.pid)
    this.products[getIndex]=prodObj
    return of(prodObj)

  }

  OnRemove(prodObj:Iproduct):Observable<Iproduct>{
    let getIndex =this.products.findIndex(prod=> prod.pid ===prodObj.pid)
    this.products.splice(getIndex,1)
    return of(prodObj)
  }
}
