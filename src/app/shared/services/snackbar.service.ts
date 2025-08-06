import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';


@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _matSnack:MatSnackBar
  ) { }

  openSnackbar(mag:string){
    let matConfig:MatSnackBarConfig={
      duration:3000,
      horizontalPosition:'left',
      verticalPosition:'top'
    }
    this._matSnack.open(mag,'Close',matConfig)
  }
}
