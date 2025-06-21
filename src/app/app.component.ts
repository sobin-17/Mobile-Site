import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiResponseModel, Mobiles, User } from './core/classes/Mobiles.model';
import { MobilesServices } from './services/mobiles.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NavbarComponent,FormsModule,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mobiles-site';

  userObj:User=new User();

}
