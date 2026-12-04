import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AuthService } from './services/auth.service';
<<<<<<< HEAD
import { PrimengModule } from '../primeng/primeng.module';
=======
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a



@NgModule({
  providers:[
    AuthService
  ],
  declarations: [
    LoginComponent,
    RegisterComponent
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    ReactiveFormsModule,
<<<<<<< HEAD
    HttpClientModule,
    PrimengModule
=======
    HttpClientModule
>>>>>>> 30c29a2d4f1a8b3676342eeda51f26acba6b654a
  ]
})
export class AuthModule { }
