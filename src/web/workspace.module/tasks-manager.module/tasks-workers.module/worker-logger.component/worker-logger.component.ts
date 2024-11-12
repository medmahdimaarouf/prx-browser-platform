import { ChangeDetectionStrategy, Component, Input, OnInit, ChangeDetectorRef, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { WorkerLog, WorkerLogMessage } from 'src/web/entities';
import { WorkersService } from 'src/web/services/workers.service/workers.service';

@Component({
  selector: 'prx-worker-logger',
  templateUrl: './worker-logger.component.html',
  styleUrls: ['./worker-logger.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkerLoggerComponent implements OnInit, AfterViewInit, OnDestroy {

  @Input() workerId!: string;
  @ViewChild('console', { static: false }) console!: ElementRef;

  log: WorkerLog = new Set();
  private scrollSpeed = 0; // Adjust this for scroll speed
  private animationFrameId: number | null = null;

  constructor(private workersService: WorkersService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {


    this.workersService.log(this.workerId).subscribe(log => {
      this.log.add(log);
      this.cdr.detectChanges();
      this.scrollToBottom();
    });
  }

  ngAfterViewInit(): void {

    this.element.addEventListener('mousedown', this.onMouseDown.bind(this));
    window.addEventListener('mouseup', this.onMouseUp.bind(this));
  }

  onMouseDown(event: MouseEvent) {
    // Check if the click is within the terminal's scrollbar area
    const isScrollbarArea = event.offsetX > this.element.clientWidth - 20; // Adjust width based on scrollbar

    if (isScrollbarArea) {
      this.isUserHoldingScrollbar = true;
    }
  }
  isUserHoldingScrollbar: boolean = false;
  // Handle mouseup event to stop tracking if the user releases the scrollbar
  onMouseUp() {
    this.isUserHoldingScrollbar = false;
  }

  ngOnDestroy(): void {

  }

  flushLog(): void {
    this.log.clear();
  }

  addLogMessage(message: string): void {
    this.log.add(new WorkerLogMessage({
      index: this.log.size + 1,
      message: message,
    }));
  }

  get element(): HTMLElement {
    return this.console.nativeElement;
  }
  scrollToBottom() {
    setTimeout(() => {
      if (this.console && !this.isUserHoldingScrollbar) {
        this.element.scroll(0, this.element.scrollHeight);
      }
    });
  }

  isUserHandlingScroll(): boolean {
    return this.element.scrollHeight - this.element.scrollTop > this.element.clientHeight + 20;
  }
}
