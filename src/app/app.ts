import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { Sidenavbar } from "./sidenavbar/sidenavbar";
import { ActivatedRoute, NavigationEnd, Router, RouterModule, RouterOutlet } from '@angular/router';
// import { BomComponent } from "./bom.component/bom.component";
import { filter } from 'rxjs';
import { ProfileDropdownComponent } from './components/profile-dropdown.component';



import { AuthService } from './services/auth.service';
import { inject } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Sidenavbar, RouterOutlet, RouterModule, CommonModule, ProfileDropdownComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  protected readonly title = signal('prodmaster');

  currentHeading: string = '';
  public authService = inject(AuthService);

  isDashboard = false;

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event: any) => {
      this.isDashboard = !event.urlAfterRedirects.includes('/login');
      // const route = this.getChild(this.activatedRoute); 
      // this.currentHeading = route.snapshot.data['heading'] || ''; 
    });
  }

  // getChild(route: ActivatedRoute): ActivatedRoute { 
  //   while (route.firstChild) { 
  //     route = route.firstChild; 
  //   } return route; 
  // }

  onLogout() {
    this.authService.logout();
  }
}
