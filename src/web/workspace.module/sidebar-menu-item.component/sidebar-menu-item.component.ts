import { Component, ElementRef, EventEmitter, HostListener, Input, OnDestroy, OnInit, Output, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';

export interface MenuItem {
  icon: string;
  title: string;
  children?: MenuItem[];
  link?: string[];
}
@Component({
  selector: 'prx-sidebar-menu-item',
  templateUrl: './sidebar-menu-item.component.html',
  styleUrls: ['./sidebar-menu-item.component.scss']
})
export class SidebarMenuItemComponent {
  @Input() title = '';
  @Input() index: number = 0;
  @Input() icon = '';
  @Input() children?: MenuItem[] = [];
  @Input() isToggled: boolean = false;
  @Input() separated: boolean = true;
  @Input() link?:Array<string> = [];
  @Output() toggled: EventEmitter<boolean> = new EventEmitter<boolean>();


  @HostListener('document:click', ['$event.target'])
  onClick(targetElement: HTMLElement): void {
    const clickedInside = this.elementRef.nativeElement.contains(targetElement);
    if (!clickedInside) {
      if (this.isToggled) this.toggleMenu();
    }
  }

  constructor(private elementRef: ElementRef,private router:Router) {
  }

  get offsetTop(): number {
    return this.elementRef.nativeElement.offsetTop;
  }
  toggleMenu(): void {
    this.isToggled = !this.isToggled;
    this.toggled.emit(this.isToggled);
  }


  navigate(path:any | any[]):void {
    if(path && path.length) this.router.navigate(path);
  }
}
