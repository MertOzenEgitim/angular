import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: ` <span class="badge">Yeni</span> `,
  styles: [
    `
      .badge {
        background: gold;
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 12px;
      }
    `,
  ],
})
export class BadgeComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
