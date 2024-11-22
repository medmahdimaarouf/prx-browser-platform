import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, pipe, tap } from 'rxjs';
import { ApiResponse, SuccessApiResponse } from 'src/utils';

@Injectable({
  providedIn: 'root'
})
export class PrxApiService {

  public static API_BASE_URL = 'http://api.proxtractor.com/api';

  constructor(public http: HttpClient) { }

  responsePipe = pipe(
    tap((res: ApiResponse) => {
      if (!res.success) throw res;
    }),
    map((res: ApiResponse) => (res as SuccessApiResponse).data),
  )
}
