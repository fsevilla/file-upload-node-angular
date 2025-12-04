import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DragNDrop } from './drag-ndrop';

describe('DragNDrop', () => {
  let component: DragNDrop;
  let fixture: ComponentFixture<DragNDrop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DragNDrop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DragNDrop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
