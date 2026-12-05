import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Activity } from '../models/activity';


@Injectable({ providedIn: 'root' })
export class ActivitiesService {
  private readonly url = 'http://localhost:3000/activities';
  private updateSubject = new Subject<void>();
  changeActivities = this.updateSubject.asObservable();

  constructor(private http: HttpClient) {}

  listarActividades(): Observable<Activity[]> {
    return this.http.get<Activity[]>(this.url);
  }

  notifyUpdateActivity() {
    this.updateSubject.next();
  }
}