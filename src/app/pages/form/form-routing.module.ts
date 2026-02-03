import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FormTodosComponent } from './form-todos/form-todos.component';

const routes: Routes = [
  {
    path: 'form-todos',
    component: FormTodosComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FormRoutingModule { }
