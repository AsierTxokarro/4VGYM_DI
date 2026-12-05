import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Activity } from '../models/activity';


@Injectable({ providedIn: 'root' })
export class ActivitiesService {
  private readonly urlActivity = 'http://localhost:3000/activities';
  private updateSubject = new Subject<void>();
  changeActivities = this.updateSubject.asObservable();
 

  constructor(private http: HttpClient) {}

  listarActividades(): Observable<Activity[]> {
    return this.http.get<Activity[]>(this.urlActivity);
  }

  notifyUpdateActivity() {
    this.updateSubject.next();
  }

   editarActividad(id: number, actividad: Activity): Observable<Activity> {
          return this.http
          .put<Activity>(`${this.urlActivity}/${id}`, actividad);
      }
  
    borrarActividad(id: number): Observable<void> {
          return this.http
          .delete<void>(`${this.urlActivity}/${id}`);
    }
}