import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from "@angular/router";
import { filter } from 'rxjs';
import { LanguageSwitcherComponent } from "../languageSwitcher.ts/languageSwitcher";
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, LanguageSwitcherComponent, TranslateModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
router = inject(Router);

navtabs = [
  { label: 'NAV.SCHEDULE', route: '/dashboard', count: 5, active: false },
  { label: 'NAV.ALL_MEETINGS', route: '/all-meetings', count: 3, active: false },
];

constructor() {
  this.router.events
    .pipe(filter(event => event instanceof NavigationEnd))
    .subscribe(() => {
      this.syncActiveTab();
    });

  // Run once on load
  this.syncActiveTab();
}

syncActiveTab(): void {
  const currentUrl = this.router.url;

  this.navtabs.forEach(tab => {
    tab.active = currentUrl.startsWith(tab.route);
  });
}

  onNewMeeting(): void {
    console.log('New meeting clicked');
  }

}
