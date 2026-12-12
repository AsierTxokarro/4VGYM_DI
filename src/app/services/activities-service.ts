import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable, Subject, switchMap } from 'rxjs';
import { Activity } from '../models/activity';
import { ActivityNew } from '../models/activity-new';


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

 
anadirActividad(nueva: ActivityNew): Observable<Activity> {
  return this.completar(nueva).pipe(
    switchMap(act => this.http.post<Activity>(this.urlActivity, act))
  );
}
 

editarActividad(id: number, nueva: ActivityNew): Observable<Activity> {
  return this.completar(nueva).pipe(
    switchMap(act => this.http.put<Activity>(`${this.urlActivity}/${id}`, { ...act, id }))
  );
}
  
    borrarActividad(id: number): Observable<void> {
          return this.http
          .delete<void>(`${this.urlActivity}/${id}`);
    }

   private completar(nueva: ActivityNew) {
  return forkJoin({
    tipos: this.http.get<any[]>('http://localhost:3000/activity-types'),
    monitores: this.http.get<any[]>('http://localhost:3000/monitors'),
  }).pipe(
    switchMap(({ tipos, monitores }) => [{
      activity_type: tipos.find(t => t.id === nueva.activity_type_id),
      monitors: nueva.monitors_id.map(id => monitores.find(m => m.id === id)),
      date_start: nueva.date_start,
      date_end: nueva.date_end,
    }])
  );
}
}