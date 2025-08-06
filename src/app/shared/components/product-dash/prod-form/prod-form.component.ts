import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/shared/models/prod';
import { ProdServiceService } from 'src/app/shared/services/prod-service.service';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';
import { UuidService } from 'src/app/shared/services/uuid.service';

@Component({
  selector: 'app-prod-form',
  templateUrl: './prod-form.component.html',
  styleUrls: ['./prod-form.component.scss']
})
export class ProdFormComponent implements OnInit {

  editProd!:Iproduct
  prodId!:string
  prodForm!:FormGroup
  isEdit:boolean=false
  canReturn!:string
  constructor(
    private _prod:ProdServiceService,
    private _active:ActivatedRoute,
    private _snack:SnackbarService,
    private _router:Router,
    private _uuid:UuidService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.onEdit()

    this._active.queryParams.subscribe((param)=>{
      this.canReturn=param['canEdit']
      if(this.canReturn && this.canReturn==='0'){
        this.prodForm.disable()
      }
    })
  }

  createForm(){
    this.prodForm=new FormGroup({
       pname:new FormControl(null,[Validators.required]),
      pstatus:new FormControl(null,[Validators.required]),
      canreturn:new FormControl(null,[Validators.required])
    })
  }

  onEdit(){
    this._active.params.subscribe(param=>{
      this.prodId=param['pid']
      if(this.prodId){
        this.isEdit=true
        this._prod.fetchSingle(this.prodId).subscribe({
          next:data=>{
            this.editProd=data
            this.prodForm.patchValue(this.editProd)

          }
        })
      }
    })
  }

  onAdd(){
    if(this.prodForm.valid){
      let prodObj:Iproduct={
        ...this.prodForm.value,pid:this._uuid.generateUuid()
      }
      this._prod.AddProd(prodObj).subscribe({
        next:data=>{
          console.log(data);
          this.prodForm.reset()
          this._snack.openSnackbar(`The product ${prodObj.pname} has been added successfully`)
          this._router.navigate(['products'])
          
        },error:err=>{
          return err
        }
      })
    }
  }

  onUpdate(){
    if(this.prodForm.valid){
      let updated:Iproduct={
        ...this.prodForm.value,pid:this.prodId
      }
      this._prod.UpProd(updated).subscribe({
        next:data=>{
          console.log(data);
          
          
        },error:err=>{
          return err
        }
      })
      this.prodForm.reset()
          this._snack.openSnackbar(`The product ${updated.pname} has been updated successfully`)
          this._router.navigate(['products'])
    }
  }

}
