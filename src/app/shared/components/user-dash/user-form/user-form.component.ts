import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/shared/models/user';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UserServiceService } from 'src/app/shared/services/user-service.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  userForm!:FormGroup
  userId!:string
  editUSer!:Iuser
  isEdit:boolean=false
  userRole!:string
  updateBtn:boolean=false
  constructor(
    private _user:UserServiceService,
    private _uuid:UuidService,
    private _active:ActivatedRoute,
    private _route:Router,
    private _snack:SnackbarService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.editUser()

    this.userRole=this._active.snapshot.queryParams['userRole']
    if(this.userRole && this.userRole=='candidate'){
      this.userForm.disable()
    }


  }


  createForm(){
    this.userForm=new FormGroup({
      username:new FormControl(null,[Validators.required]),
      userrole:new FormControl(null,[Validators.required])
    })
  }


  editUser(){
    this._active.params.subscribe(param=>{
      this.userId=param['userId']
      if(this.userId){
        this.isEdit=true
        this._user.fetchUser(this.userId).subscribe({
          next:data=>{
            this.editUSer=data
            this.userForm.patchValue(this.editUSer)
          },error:err=>{
            return err
          }
        })
      }
    })
  }

  onAdd(){
    if(this.userForm.valid){
      let userObj:Iuser={
        ...this.userForm.value,userid:this._uuid.generateUuid()

      }
      this._user.onUserAdd(userObj).subscribe({
        next:data=>{
          console.log(data);
          this.userForm.reset()
          this._route.navigate(['users'])
          this._snack.openSnackbar(`The user ${userObj.username} has been addedd Successfully`)
          
          
        },error:err=>{
          return err
        }
      })
    }
  }

  onUpdate(){
    if(this.userForm.valid){
      let updated:Iuser={
        ...this.userForm.value,userid:this.userId
      }
      this._user.onUserUp(updated).subscribe({
        next:data=>{
          console.log(data);
          this.userForm.reset()
          this._route.navigate(['users'])
          this._snack.openSnackbar(`The user ${updated.username} has been updated successfully`)
          
        },error:err=>{
          return err
        }
      })
    }
  }

}
