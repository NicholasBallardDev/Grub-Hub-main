import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  user: any = JSON.parse(localStorage.getItem('user') || '{}');
  private subscription!: Subscription;

  constructor(private router: Router, private userService: UserService) {}

  ngOnInit() {
    this.subscription = interval(200).subscribe(() => {
      const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
      if (JSON.stringify(storedUser) !== JSON.stringify(this.user)) {
        this.user = storedUser;
      }
    });
  }

  ngOnDestroy() {
    window.removeEventListener('storage', this.syncUserFromStorage);
  }
  private syncUserFromStorage = () => {
    this.user = JSON.parse(localStorage.getItem('user') || 'null');
  };

  logout() {
    localStorage.removeItem('user');
    this.syncUserFromStorage();
    this.router.navigate(['/login']);
  }
}
