import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlatformLayoutComponent } from './platform-layout.component/platform-layout.component';

const routes: Routes = [
  {
    path: '',
    component: PlatformLayoutComponent,
    loadChildren: () => import('./workspace.module/workspace.module').then(m => m.WorkspaceModule)
  },
  {
    path: 'auth',
    loadChildren: () => import('./authentification/authentification.module').then(m => m.AuthentificationModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class PlatformRoutingModule { }
