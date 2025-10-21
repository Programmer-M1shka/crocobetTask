import { Component, OnInit, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: false
})
export class HeaderComponent implements OnInit {
  currentDateTime: string = '';
  private intervalId: any;

  constructor(
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.updateDateTime();
    
    this.ngZone.runOutsideAngular(() => {
      this.intervalId = setInterval(() => {
        this.updateDateTime();
        this.cdr.detectChanges();
      }, 1000);
    });
  }

  updateDateTime(): void {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };
    this.currentDateTime = now.toLocaleString('ka-GE', options);
  }
}