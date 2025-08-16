import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompcComponent } from './comp-c.component';

describe('CompcComponent', () => {
  let component: CompcComponent;
  let fixture: ComponentFixture<CompcComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CompcComponent]
    });
    fixture = TestBed.createComponent(CompcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
