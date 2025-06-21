import { Component, inject, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiResponseModel, Mobiles, User } from '../../core/classes/Mobiles.model';
import { MobilesServices } from '../../services/mobiles.service';
import { CommonModule } from '@angular/common';
import { LoginComponent } from "../../login/login.component";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule,],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  @Input() cartCount:string=''

  userObj:User=new User();

  loggedMobileData:Mobiles=new Mobiles();

  private mobilesService = inject(MobilesServices);
  constructor(private router:Router){
    const loggedData=localStorage.getItem('practoLogin');
    if(loggedData != null){
      this.loggedMobileData=JSON.parse(loggedData);
    }

  }

  showLogin(){
    const model=document.getElementById('loginModel');
    if(model != null){
      model.style.display='block'
    }
  }

  closeLogin(){
    const model=document.getElementById('loginModel');
    if(model != null){
      model.style.display='none'
    }
  }
  onLogin(){
    this.mobilesService.login(this.userObj).subscribe((res:ApiResponseModel)=>{
      if(res.result){
        this.loggedMobileData=res.data;
        localStorage.setItem('practologin',JSON.stringify(res.data))
        this.closeLogin();

      }else{
        alert(res.message)
      }
    })

  }
  logOff(){
    localStorage.removeItem('practologin');
    this.loggedMobileData=new Mobiles();
    this.router.navigateByUrl('home');
  }

}
