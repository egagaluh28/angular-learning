import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTodosComponent } from './form-todos.component';

describe('FormTodosComponent', () => {
  let component: FormTodosComponent;
  let fixture: ComponentFixture<FormTodosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormTodosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FormTodosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
