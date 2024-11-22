import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable } from 'rxjs';
import { CacheService } from 'src/web/services/cache.service/cache.service';

@Injectable({
  providedIn: 'root'
})
export class AuthentificatedGuard implements CanActivate {
  constructor(private cacheService: CacheService, private jwtHelperService: JwtHelperService, private router: Router) { }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    const token: string | null = this.cacheService.getAccessToken();
    if (!!token && !this.jwtHelperService.isTokenExpired(token)) return true;
    else return this.router.navigate(['/auth'])
  }

}
