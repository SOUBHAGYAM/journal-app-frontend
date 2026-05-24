import {

  Component,

  EventEmitter,

  Input,

  Output

} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

@Component({

  selector: 'app-journal-form',

  standalone: true,

  imports: [

    CommonModule,

    FormsModule

  ],

  templateUrl: './journal-form.html',

  styleUrls: ['./journal-form.css']
})

export class JournalForm {

  @Input()
  title: string = '';

  @Input()
  content: string = '';

  @Input()
  isEditing: boolean = false;

  @Output()
  titleChange =
    new EventEmitter<string>();

  @Output()
  contentChange =
    new EventEmitter<string>();

  @Output()
  submitJournal =
    new EventEmitter<void>();
}