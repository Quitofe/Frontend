import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  private authService=inject(AuthService)
  private router = inject(Router)


  loginForm=new FormGroup({
    email:new FormControl("", [Validators.email, Validators.required]),
    password: new FormControl("", Validators.required)
  })

  funIngresar(){
    this.authService.loginConNest(this.loginForm.value).subscribe(
      (res)=>{
        console.log(res)
<<<<<<< HEAD
        this.router.navigate(["/admin"])
=======
        this.router.navigate(["admin"])
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a
      },
      (error)=>{
        console.log(error)
      }
    )
    //alert("Ingresando...")
  }

}
