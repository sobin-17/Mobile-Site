import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports:[RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginObj = { email: '', password: '' };

  constructor(private router: Router) {}

  onLogin() {
    // Simulated user check
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const user = storedUsers.find((u: any) => u.email === this.loginObj.email && u.password === this.loginObj.password);

    if (user) {
      alert('Login successful!');
      localStorage.setItem('angular-token', 'fake-jwt-token');
      this.router.navigateByUrl('');
    } else {
      alert('Invalid email or password');
    }
  }
}
