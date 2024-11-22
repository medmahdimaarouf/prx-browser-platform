import { Injectable } from '@angular/core';
import { User } from 'src/web/entities/user.entity';

@Injectable({
  providedIn: 'root'
})
export class CacheService {

  static ACCESS_TOKEN_KEY: string = 'access_token';
  static USER_PROFILE_KEY: string = 'user-profile';

  constructor() { }

  getAccessToken(): string | null {
    return sessionStorage.getItem(CacheService.ACCESS_TOKEN_KEY);
  }

  setAccessToken(token: string): string {
    sessionStorage.setItem(CacheService.ACCESS_TOKEN_KEY, token);
    return token;
  }

  getUserProfile(): User | null {
    const userCache = localStorage.getItem(CacheService.USER_PROFILE_KEY);
    return userCache ? new User(JSON.parse(userCache)) : null;
  }

  setUserProfile(user: User): User {
    localStorage.setItem(CacheService.USER_PROFILE_KEY, JSON.stringify(user));
    return user;
  }

  deleteUserProfile(): void {
    localStorage.removeItem(CacheService.USER_PROFILE_KEY);
  }
  deleteAccessToken(): void {
    sessionStorage.removeItem(CacheService.ACCESS_TOKEN_KEY);
  }
}
