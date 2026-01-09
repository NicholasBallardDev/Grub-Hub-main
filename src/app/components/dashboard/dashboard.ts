import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';
import { interval, startWith, switchMap } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

/**
 * Dashboard component
 */
export class Dashboard implements OnInit {
  user: any = {};
  statistics: any = {};

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }

    //Dynamically updates every five seconds, emits instantly
    interval(5000).pipe(
      startWith(0),
      switchMap(() => this.userService.dashboard())
    ).subscribe({
      next: (data: any) => {
        this.statistics = data.statistics;
        console.log('Dashboard statistics:', data.statistics);
      },
      error: (err) => {
        console.error('Failed to load dashboard stats:', err);
      }
    });
  }
}
