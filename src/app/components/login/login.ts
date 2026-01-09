import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  user: User = new User();
  error: string = '';

  //Logs in user if details are correct.
  constructor(private userService: UserService, private router: Router){}
  login (){
    this.userService.login(this.user).subscribe({
      next: (data: any) => { 
        localStorage.setItem('user',  JSON.stringify(data.user));
        this.router.navigate(["dashboard"]);
      },
      error: (err) => {
        this.error = err.error.error || 'Invalid email or password. Please try again.';
      }
    });
  }
}