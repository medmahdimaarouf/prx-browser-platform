import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { PrxApiService } from '../prx-api.service/prx-api.service';
import { CacheService } from '../cache.service/cache.service';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from 'src/utils';

@Injectable({
  providedIn: 'root'
})
export class AuthService extends PrxApiService {
  constructor(private httpClient: HttpClient, private cachService: CacheService) {
    super(httpClient);
  }
  signOut() {
    this.cachService.deleteAccessToken();
    this.cachService.deleteUserProfile();
  }

  signin(username: string, password: string): Observable<{
    id: string,
    firstName: string,
    lastName: string,
    country: string,
    mobilePhone: string,
    email: string,
    token: string
  }> {
    return this.http.post<ApiResponse>(`${PrxApiService.API_BASE_URL}/account/signin`, { email: username, password: password }).pipe<any>(this.responsePipe);
  }
}
