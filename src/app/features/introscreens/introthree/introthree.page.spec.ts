import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntrothreePage } from './introthree.page';

describe('IntrothreePage', () => {
  let component: IntrothreePage;
  let fixture: ComponentFixture<IntrothreePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IntrothreePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
