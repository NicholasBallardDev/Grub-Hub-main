import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  user: User = new User;
  error: string = '';
  constructor(private userService: UserService, private router: Router){}

  register() {
    this.userService.register(this.user).subscribe({
      next: () => this.router.navigate(['/login']),
      error: (err) => {
        this.error = err.error.error || 'Registration failed. Please try again.';
    }});
  }
}
