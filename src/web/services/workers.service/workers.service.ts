import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TaskWorker } from 'src/web/entities';


@Injectable({
  providedIn: 'root'
})
export class WorkersService {


  constructor(private http: HttpClient) { }

  getWorkers(): Observable<Array<TaskWorker>> {
    return this.http.get(`/api/workers`, { responseType: 'json' }).pipe(map(res => (res as any).data))
  }

  getWorkerById(workerId: string): Observable<TaskWorker> {
    return this.http.get(`/api/workers/${workerId}`, { responseType: 'json' }).pipe(map(res => (res as any).data))

  }

  log(workerId: string): Observable<any> {
    return new Observable<any>(subscriber => {
      const eventSource = new EventSource(`/api/workers/${workerId}/log`);

      eventSource.onmessage = (event) => {
        subscriber.next(JSON.parse(event.data)) // Add new log to the array
      };

      eventSource.onerror = () => {
        eventSource.close();  // Close connection if an error occurs
        subscriber.error('Error occurred while fetching logs');
      };
    });

  }

  dataSet(workerId: string): Observable<any> {
    return this.http.get(`/api/workers/${workerId}/data`, { responseType: 'json' }).pipe(map(res => (res as any).data))
  }
}
