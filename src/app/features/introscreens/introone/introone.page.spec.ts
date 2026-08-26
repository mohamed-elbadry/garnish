import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntroonePage } from './introone.page';

describe('IntroonePage', () => {
  let component: IntroonePage;
  let fixture: ComponentFixture<IntroonePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IntroonePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
