import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { timeout } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private baseUrl = 'http://localhost:3001/trainers';

  constructor(private http: HttpClient) {}

  getTrainer(id?: number) {
    const url = id ? `${this.baseUrl}/${id}` : `${this.baseUrl}/1`;
    return this.http.get<any>(url).pipe(timeout(5000));
  }

  getAllTrainers() {
    return this.http.get<any[]>(this.baseUrl).pipe(timeout(5000));
  }
}
