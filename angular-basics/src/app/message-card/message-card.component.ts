import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-message-card',
  templateUrl: './message-card.component.html',
  styleUrls: ['./message-card.component.css'],
})
export class MessageCardComponent implements OnInit {
  sender = 'Ayşe Yılmaz';
  subject = 'Toplantı notları';
  constructor() {}

  ngOnInit(): void {}
}
