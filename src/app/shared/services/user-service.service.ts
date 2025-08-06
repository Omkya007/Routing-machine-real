import { Injectable } from '@angular/core';
import { Iuser } from '../models/user';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  users:Array<Iuser>= [
  {
    username: "john_doe",
    userid: '101',
    userrole:'candidate' ,
   
  },
  {
    username: "jane_smith",
    userid: '102',
    userrole: "candidate",
    
  },
  {
    username: "rahul_kumar",
    userid: '103',
    userrole: "super_admin",
    
  },
  {
    username: "lisa_ray",
    userid: '104',
    userrole: "admin",
    
  }
];
  constructor() { }

  fetchAlluser():Observable<Iuser[]>{
    return of(this.users)
  }

  fetchUser(id:string):Observable<Iuser>{
    let userObj:Iuser=this.users.find(user=> user.userid===id) as Iuser
    return of(userObj)

  }
  onUserAdd(userObj:Iuser):Observable<Iuser>{
    this.users.push(userObj)
    return of(userObj)
  }

  onUserUp(userObj:Iuser):Observable<Iuser>{
    let getIndex =this.users.findIndex(user=> user.userid ===userObj.userid)
    this.users[getIndex]=userObj
    return of(userObj)

  }

  onUserRemove(userObj:Iuser):Observable<Iuser>{
    let getIndex =this.users.findIndex(user=> user.userid===userObj.userid)
    this.users.splice(getIndex,1)
    return of(userObj)
  }
}
