import { Component, ViewChild, ElementRef, OnInit } from "@angular/core";
import { UntypedFormGroup, Validators, FormBuilder } from "@angular/forms";
import { AppService } from "src/app/shared/service/app.service";
import { NgbModal, NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import Swal from "sweetalert2";

@Component({
  selector: "app-todos-page",
  templateUrl: "./todos-page.component.html",
  styleUrls: ["./todos-page.component.scss"],
})
export class TodosPageComponent implements OnInit {
  @ViewChild("addModal") addModal!: ElementRef;
  @ViewChild("editModal") editModal!: ElementRef;

  todosAdd: UntypedFormGroup;
  todosEdit: UntypedFormGroup;
  dataTodos: any[] = [];

  constructor(
    private service: AppService,
    private formBuilder: FormBuilder,
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
  ) {
    this.todosAdd = this.formBuilder.group({
      title: ["", Validators.required],
      description: ["", Validators.required],
      status: ["", Validators.required],
    });

    this.todosEdit = this.formBuilder.group({
      id: null,
      title: ["", Validators.required],
      description: ["", Validators.required],
      status: ["", Validators.required],
    });
  }

  ngOnInit(): void {
    this.service.get("/todos").subscribe((res: any) => {
      this.dataTodos = res.data;
      console.log(this.dataTodos);
    });
  }

  // Add Modal
  addModalOpen(): void {
    this.todosAdd.reset();
    this.modalService.open(this.addModal);
  }

  onSubmit(): void {
    if (this.todosAdd.valid) {
      this.service.post("/todos", this.todosAdd.value).subscribe((res: any) => {
        if (res.status === "success" || res.data) {
          Swal.fire("Success", "Task added successfully", "success");
          this.modalClose();
          this.ngOnInit();
        } else {
          Swal.fire("Error", "Failed to add task", "error");
        }
      });
    }
  }

  // Edit Modal
  editModalOpen(item: any): void {
    console.log(item);
    this.todosEdit.patchValue({
      id: item.id,
      title: item.title,
      description: item.description,
      status: item.status,
    });
    this.modalService.open(this.editModal);
  }

  onEdit(): void {
    const editData = this.todosEdit.value;
    if (this.todosEdit.valid) {
      this.service
        .put(`/todos/${editData.id}`, editData)
        .subscribe((res: any) => {
          if (res.status === "success" || res.data) {
            Swal.fire("Success", "Task updated successfully", "success");
            this.modalClose();
            this.ngOnInit();
          } else {
            Swal.fire("Error", "Failed to update task", "error");
          }
        });
    }
  }

  onDelete(id: number): void {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.delete(`/todos/${id}`).subscribe((res: any) => {
          if (res.status === "success" || res.data) {
            Swal.fire("Deleted!", "Task has been deleted.", "success");
            this.ngOnInit();
          } else {
            Swal.fire("Error", "Failed to delete task", "error");
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        Swal.fire("Cancelled", "Your task is safe :)", "error");
      }
    });
  }

  modalClose(): void {
    this.modalService.dismissAll();
  }
}
