import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/shared/models/prod';
import { ProdServiceService } from 'src/app/shared/services/prod-service.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-prod-details',
  templateUrl: './prod-details.component.html',
  styleUrls: ['./prod-details.component.scss']
})
export class ProdDetailsComponent implements OnInit {


  prodId!:string
  prodInfo!:Iproduct
  
  constructor(
    private _active:ActivatedRoute,
    private _prod:ProdServiceService,
    private _matDialog:MatDialog,
    private _route:Router,
    private _snack:SnackbarService
  ) { }

  ngOnInit(): void {
    this.single()
  }

  single(){
    this._active.params.subscribe(param=>{
      this.prodId=param['pid']
      if(this.prodId){
        this._prod.fetchSingle(this.prodId).subscribe({
          next:data=>{
            this.prodInfo=data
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
       mat_config.data=`Are you sure,want to remove ${this.prodInfo.pname} product?`
    
       let matdialog=this._matDialog.open(GetConfirmComponent,mat_config)
       matdialog.afterClosed().subscribe(res=>{
        if(res){
           this._prod.OnRemove(this.prodInfo)
        this._route.navigate(['products'])
        this._snack.openSnackbar(`The product has been removed successfully`)
        }
       })
      }
  }
  


