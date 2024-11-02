import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { PlatformModule } from './platform.module';

//enableProdMode();

platformBrowserDynamic().bootstrapModule(PlatformModule)
  .catch(err => console.error(err));
