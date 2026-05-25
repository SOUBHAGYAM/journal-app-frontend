import { Injectable } from '@angular/core';

import {

  HttpClient,

  HttpHeaders

} from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable({

  providedIn: 'root',
})

export class Journal {

  private apiUrl =
    'https://journal-app-backend-production-06ad.up.railway.app/journal';

  constructor(
    private http: HttpClient
  ) {}

  private getHeaders() {

    const token =
      localStorage.getItem('token');

    return {

      headers: new HttpHeaders({

        Authorization:
          `Bearer ${token}`
      })
    };
  }

  getAllJournals(): Observable<any> {

    return this.http.get(

      this.apiUrl,

      this.getHeaders()
    );
  }

  createJournal(journalData: any) {

    return this.http.post(

      this.apiUrl,

      journalData,

      this.getHeaders()
    );
  }

  updateJournal(id: string, data: any) {

    return this.http.put(

      `${this.apiUrl}/id/${id}`,

      data,

      this.getHeaders()
    );
  }

  deleteJournal(id: string) {

    return this.http.delete(

      `${this.apiUrl}/id/${id}`,

      this.getHeaders()
    );
  }
}