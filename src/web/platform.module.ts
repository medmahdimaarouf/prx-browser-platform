import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';//+
import { PlatformLayoutComponent } from './platform-layout.component/platform-layout.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PlatformRoutingModule } from "./platform-routing.module";
@NgModule({
  declarations: [
    PlatformLayoutComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    PlatformRoutingModule
  ],
  providers: [],
  bootstrap: [PlatformLayoutComponent]
})
export class PlatformModule { }
