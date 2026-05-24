import { Component, OnInit } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { JournalCard } from '../../components/journal-card/journal-card';
import { JournalForm } from '../../components/journal-form/journal-form';
import { Journal } from '../../services/journal';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    Navbar,
    JournalCard,
    JournalForm,
    CommonModule,
    FormsModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  journals: any[] = [];
  selectedJournalId = '';
  title = '';

  content = '';

  isEditing = false;

  constructor(private journalService: Journal) { }

  ngOnInit(): void {
    this.getJournals();
  }

  onTitleChange(value: string) {

    this.title = value;
  }

  onContentChange(value: string) {

    this.content = value;
  }

  getJournals() {
    this.journalService.getAllJournals().subscribe({
      next: (response) => {
        console.log("API RESPONSE => ", response);

        this.journals = [...response];
      },

      error: (error) => {
        console.log(error);
      }
    });
  }
  createJournal() {

    const journalData = {

      title: this.title,

      content: this.content
    };

    this.journalService
      .createJournal(journalData)
      .subscribe({

        next: () => {

          this.title = '';

          this.content = '';

          this.getJournals();

          alert('Journal Added');
           window.location.reload();
        },

        error: (error) => {

          console.log(error);

          alert('Failed to Add Journal');
        }
      });
  }

deleteJournal(id: string) {

  this.journalService
    .deleteJournal(id)
    .subscribe({

      next: () => {

        this.journals =
          this.journals.filter(

            journal => journal.id !== id
          );

        alert('Journal Deleted');
      },

      error: (error) => {

        console.log(error);

        alert('Delete Failed');
      }
    });
}
  editJournal(journal: any) {

    console.log("EDIT CLICKED");

    this.isEditing = true;

    this.selectedJournalId = journal.id;

    this.title = journal.title;

    this.content = journal.content;
     window.location.reload();
  }

  updateJournal() {

    const updatedJournal = {

      title: this.title,

      content: this.content
    };

    this.journalService
      .updateJournal(

        this.selectedJournalId,

        updatedJournal

      )
      .subscribe({

        next: () => {

          this.getJournals();

          this.isEditing = false;

          this.title = '';

          this.content = '';

          alert('Journal Updated');

           window.location.reload();
        },

        error: (error) => {

          console.log(error);

          alert('Update Failed');
        }
      });
  }

  trackById(
  index: number,
  journal: any
) {

  return journal.id;
}
}