import { AuthService } from 'src/web/services/auth.service/auth.service';
import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { CacheService } from 'src/web/services/cache.service/cache.service';
import { Router } from '@angular/router';
import { User } from 'src/web/entities/user.entity';

@Component({
  selector: 'prx-topbar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss']
})
export class TopBarComponent implements OnInit {
  @ViewChild('inboxMenu', { static: false }) inboxMenu!: ElementRef;
  @ViewChild('notficationsMenu', { static: false }) notficationsMenu!: ElementRef;


  toggledInboxMenu: boolean = false;
  toggledNotificationMenu: boolean = false;

  inboxItems: Array<{ icon: string, title: string, link: string }> = [];
  notificationsItems: Array<{ icon: string, title: string, link: string }> = [];

  get user(): User {
    return this.cacheService.getUserProfile()!;
  }
  constructor(private authService: AuthService, private cacheService: CacheService, private router: Router) { }

  ngOnInit(): void { }

  @HostListener('document:click', ['$event.target'])
  onClick(targetElement: HTMLElement): void {
    let clickedInside = (this.inboxMenu.nativeElement as HTMLElement).contains(targetElement);
    clickedInside = clickedInside || (this.notficationsMenu.nativeElement as HTMLElement).contains(targetElement);
    if (!clickedInside) {
      this.toggledInboxMenu = false;
      this.toggledNotificationMenu = false;  // close all other menus when clicking outside of them  }
    }
  }

  toggleNotificationsMenu(): void {
    this.toggledInboxMenu = false;
    this.toggledNotificationMenu = !this.toggledNotificationMenu;
  }


  toggleInboxMenu(): void {
    this.toggledInboxMenu = !this.toggledInboxMenu;
    this.toggledNotificationMenu = false;
  }

  onSignOut(): void {
    this.authService.signOut();
    this.router.navigate(['/auth']);
  }
}
