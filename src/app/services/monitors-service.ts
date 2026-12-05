import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { Monitor } from '../models/monitor';

@Injectable({ providedIn: 'root' })
export class MonitorsService {
    static readonly urlMonitors = 'http://localhost:3000/monitors';

  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnContacts: Observable<any> = this.updateSubject.asObservable();


  constructor(private http: HttpClient) { }


    anadirMonitor(monitor: Monitor): Observable<Monitor> {
        return this.http.post<Monitor>(MonitorsService.urlMonitors, monitor);
    }

    listarMonitor(): Observable<HttpResponse<Monitor[]>> {
        return this.http
        .get<Monitor[]>(MonitorsService.urlMonitors, { observe: 'response' });
    }

    editarMonitor(id: number, monitor: Monitor): Observable<Monitor> {
        return this.http
        .put<Monitor>(`${MonitorsService.urlMonitors}/${id}`, monitor);
    }

    borrarMonitor(id: number): Observable<void> {
        return this.http
        .delete<void>(`${MonitorsService.urlMonitors}/${id}`);
    }

    notifyUpdateMonitor(data:any) {
        this.updateSubject.next(data);
    }
}
