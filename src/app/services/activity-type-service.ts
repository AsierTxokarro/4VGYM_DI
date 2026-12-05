import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { ActivityTypes } from '../models/activity-type';


@Injectable({ providedIn: 'root' })
@Service()
export class ActivityTypeService {
 static readonly urlActivitieTypes = 'http://localhost:3000/activity-types';

  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnContacts: Observable<any> = this.updateSubject.asObservable();


  constructor(private http: HttpClient) { }
  
      listarTipoActividad(): Observable<HttpResponse<ActivityTypes[]>> {
        return this.http
        .get<ActivityTypes[]>(ActivityTypeService.urlActivitieTypes, { observe: 'response' });
    }

}
