import { Component, OnInit } from '@angular/core';
import { Iuser } from '../../models/user';
import { UserServiceService } from '../../services/user-service.service';

@Component({
  selector: 'app-user-dash',
  templateUrl: './user-dash.component.html',
  styleUrls: ['./user-dash.component.scss']
})
export class UserDashComponent implements OnInit {


  userArr:Array<Iuser>=[]
  constructor(
    private _user:UserServiceService
  ) { }

  ngOnInit(): void {
    this.getUser()
  }

  getUser(){
    this._user.fetchAlluser().subscribe({
      next:data=>{
        this.userArr=data
      },error:err=>{
        return err
      }
    })
  }

}
