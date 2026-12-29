import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutDefaultComponent } from '../../layout/default/layout-default.component';
import { GuideComponent } from './guide.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutDefaultComponent,
    children: [
      {
        path: '',
        redirectTo: 'start',
        pathMatch: 'full',
      },
      {
        path: 'start',
        component: GuideComponent,
        data: { file: 'assets/start.md' },
      },
      {
        path: 'emits',
        component: GuideComponent,
        data: { file: 'assets/emits.md' },
      },
      {
        path: 'props',
        component: GuideComponent,
        data: { file: 'assets/props.md' },
      },
      {
        path: 'methods',
        component: GuideComponent,
        data: { file: 'assets/methods.md' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GuideRoutingModule {}
