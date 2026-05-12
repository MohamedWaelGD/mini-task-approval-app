import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpsertTask } from './upsert-task';

describe('UpsertTask', () => {
  let component: UpsertTask;
  let fixture: ComponentFixture<UpsertTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpsertTask],
    }).compileComponents();

    fixture = TestBed.createComponent(UpsertTask);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
