import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  login(username: string, password: string): boolean {
    return username === 'admin' && password === 'admin'; // sample logic
  }
}
