import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {


  loginForm!:FormGroup
  signUp!:FormGroup
  alreadySignUp:boolean=false
  constructor() { }

  ngOnInit(): void {
    this.loginFormg()
    this.signUpForm()
  }

  loginFormg(){
    this.loginForm=new FormGroup({
      email:new FormControl(null,[Validators.required]),
      password:new FormControl(null,[Validators.required])
    })
  }

  signUpForm(){
    this.signUp=new FormGroup({
      email:new FormControl(null,[Validators.required]),
      password:new FormControl(null,[Validators.required]),
      userrole:new FormControl(null,[Validators.required])
    })
  }

 
  get f(){
    return this.loginForm.controls
  }

   get s(){
    return this.signUp.controls
  }

}
