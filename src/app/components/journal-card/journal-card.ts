import { Component, Input, Output, EventEmitter } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({

  selector: 'app-journal-card',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './journal-card.html',

  styleUrls: ['./journal-card.css']
})

export class JournalCard {

  @Input() title!: string;

  @Input() content!: string;

  @Input() date!: string;

  @Output()
  delete = new EventEmitter<void>();

  @Output()
  edit = new EventEmitter<void>();
}