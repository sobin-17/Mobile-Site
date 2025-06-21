import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports:[RouterLink],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  signupObj = { name: '', email: '', password: '' };

  constructor(private router: Router) {}

  onSignup() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    const exists = users.find((u: any) => u.email === this.signupObj.email);
    if (exists) {
      alert('Email already exists');
      return;
    }

    users.push(this.signupObj);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Signup successful!');
    this.router.navigateByUrl('/login');
  }
}
