import { Component, OnInit } from '@angular/core';
import { Ifair } from '../../models/fair';
import { FairServiceService } from '../../services/fair-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-fairs',
  templateUrl: './fairs.component.html',
  styleUrls: ['./fairs.component.scss']
})
export class FairsComponent implements OnInit {


  fairArray:Array<Ifair>=[]
  constructor(
    private _fairS:FairServiceService,
    private _route:Router,
    private _active:ActivatedRoute
  ) { }

  ngOnInit(): void {

    this.fairArray=this._fairS.fetchAllFairs()
    this._route.navigate([this.fairArray[0].fairId],{
      relativeTo:this._active
    })

  }

}
