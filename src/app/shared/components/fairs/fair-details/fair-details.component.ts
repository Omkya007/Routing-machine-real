import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Ifair } from 'src/app/shared/models/fair';
import { FairServiceService } from 'src/app/shared/services/fair-service.service';

@Component({
  selector: 'app-fair-details',
  templateUrl: './fair-details.component.html',
  styleUrls: ['./fair-details.component.scss']
})
export class FairDetailsComponent implements OnInit {

  fairId!:string
  fairObj!:Ifair
  constructor(
    private _fairService:FairServiceService,
    private _active:ActivatedRoute
  ) { }

  ngOnInit(): void {

    this._active.params.subscribe(param=>{
      this.fairId=param['fairId']
      if(this.fairId){
        this._fairService.fecthDetail(this.fairId).subscribe({
          next:data=>{
            this.fairObj=data
          },error:err=>{
            console.log(err);
            
          }
        })
      }
    })
    
  }

}
