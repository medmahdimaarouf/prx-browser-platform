import { HttpClientModule } from '@angular/common/http'; //+
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { JwtModule } from "@auth0/angular-jwt";
import { PlatformLayoutComponent } from './platform-layout.component/platform-layout.component';
import { PlatformRoutingModule } from "./platform-routing.module";
import { CacheService } from './services/cache.service/cache.service';



@NgModule({
  declarations: [
    PlatformLayoutComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    JwtModule.forRoot({
      config: {
        tokenGetter: () => localStorage.getItem(CacheService.ACCESS_TOKEN_KEY),
        allowedDomains: ["api.proxtractor.com", 'localhost'],
        //disallowedRoutes: ["http://example.com/examplebadroute/"],
      },
    }),
    PlatformRoutingModule
  ],
  providers: [],
  bootstrap: [PlatformLayoutComponent]
})
export class PlatformModule { }
