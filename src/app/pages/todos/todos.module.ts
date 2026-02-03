import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";

import { TodosRoutingModule } from "./todos-routing.module";
import { TodosPageComponent } from "./todos-page/todos-page.component";
import { SharedModule } from "src/app/shared/shared.module";

@NgModule({
  declarations: [TodosPageComponent],
  imports: [CommonModule, TodosRoutingModule, ReactiveFormsModule, NgbModule, SharedModule],
  providers: [NgbActiveModal],
})
export class TodosModule {}
