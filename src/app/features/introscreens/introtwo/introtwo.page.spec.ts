import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntrotwoPage } from './introtwo.page';

describe('IntrotwoPage', () => {
  let component: IntrotwoPage;
  let fixture: ComponentFixture<IntrotwoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IntrotwoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
