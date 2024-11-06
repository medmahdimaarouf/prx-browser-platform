import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterMap } from '@proxtractor/core';

@Injectable({
  providedIn: 'root'
})
export class TasksGroupsService {

  constructor(private http: HttpClient) { }

  fetchRouteMap(path?: string): Observable<RouterMap> {
    return this.http.get<RouterMap>(`api/${path || ''}`, { responseType: 'json' });
  }
}
