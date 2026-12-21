import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, isActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  isAuthenticated = false;

  public authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.isAuthenticated = false;

        //da sochi kum / samo
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout failed.', error);
      },
    });
  }

  public isLoginPage = isActive('/login', this.router, {
    paths: 'exact',
  });

  public isRegisterPage = isActive('/register', this.router, {
    paths: 'exact',
  });

  public isEventsPage = isActive('/events', this.router, {
    paths: 'exact',
  });
}
