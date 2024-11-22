import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlatformLayoutComponent } from './platform-layout.component/platform-layout.component';
import { AuthentificatedGuard } from './guards/authentificated.guard/authentificated.guard';

const routes: Routes = [
  {
    path: '',
    component: PlatformLayoutComponent,
    loadChildren: () => import('./workspace.module/workspace.module').then(m => m.WorkspaceModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./auth.module/auth.module').then(m => m.AuthModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class PlatformRoutingModule { }
