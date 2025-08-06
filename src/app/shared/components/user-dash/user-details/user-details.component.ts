import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/shared/models/user';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UserServiceService } from 'src/app/shared/services/user-service.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {


  userId!:string
  userInfo!:Iuser
  constructor(
    private _user:UserServiceService,
    private _active:ActivatedRoute,
    private _route:Router,
    private _snack:SnackbarService,
    private _matDialog:MatDialog
  ) { }

  ngOnInit(): void {
    this.getUserDetail()
  }

  getUserDetail(){
    this._active.params.subscribe(param=>{
      this.userId=param['userId']
      if(this.userId){
        this._user.fetchUser(this.userId).subscribe({
          next:data=>{
            this.userInfo=data
          },error:err=>{
            return err
          }
        })
        
      }
    })
  }

  onRemove(){
   let mat_config=new MatDialogConfig()
   mat_config.width='600px',
   mat_config.maxHeight='90%',
   mat_config.disableClose=true,
   mat_config.data=`Are you sure,want to remove ${this.userInfo.username} user?`

   let matdialog=this._matDialog.open(GetConfirmComponent,mat_config)
   matdialog.afterClosed().subscribe(res=>{
    if(res){
       this._user.onUserRemove(this.userInfo)
    this._route.navigate(['users'])
    this._snack.openSnackbar(`The user has been removed successfully`)
    }
   })
  }

}
