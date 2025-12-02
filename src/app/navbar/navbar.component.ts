import { AfterViewChecked, Component, DoCheck, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../Service/auth-service';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements DoCheck {
  ngDoCheck(): void {
        this.loggedin = this._authservice.isLoggedIn();
  }
  loggedin!: boolean;
  logo = '/log.png';
  _authservice = inject(AuthService);
  logout() {
    this._authservice.logout();
  }

}
