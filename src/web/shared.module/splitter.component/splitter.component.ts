import { Component, ElementRef, HostListener, Input, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'prx-splitter',
  templateUrl: './splitter.component.html',
  styleUrls: ['./splitter.component.scss']
})
export class SplitterComponent {

  @ViewChild('panel1', { static: true }) panel1!: ElementRef;
  @ViewChild('panel2', { static: true }) panel2!: ElementRef;

  private isDragging = false;
  private startX: number = 0;
  @Input() leftWidth: number = 0;
  @Input() rightWidth: number = 0;

  ngAfterViewInit(): void {
    // Initialize the splitter widths
    this.leftWidth = this.panel1.nativeElement.offsetWidth;
    this.rightWidth = this.panel2.nativeElement.offsetWidth;
  }

  startDragging(event: MouseEvent): void {
    this.isDragging = true;
    this.startX = event.clientX;
  }

  @HostListener('document:mousemove', ['$event'])
  onDragging(event: MouseEvent): void {
    if (this.isDragging) {
      const deltaX = event.clientX - this.startX;
      const newWidth1 = this.leftWidth + deltaX;
      const newWidth2 = this.rightWidth - deltaX;

      // Apply the new widths to the panels
      this.panel1.nativeElement.style.width = `${newWidth1}px`;
      this.panel2.nativeElement.style.width = `${newWidth2}px`;
    }
  }

  @HostListener('document:mouseup')
  stopDragging(): void {
    this.isDragging = false;
  }


}
