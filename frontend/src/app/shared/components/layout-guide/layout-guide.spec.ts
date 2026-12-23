import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutGuide } from './layout-guide';

describe('LayoutGuide', () => {
  let component: LayoutGuide;
  let fixture: ComponentFixture<LayoutGuide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutGuide]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutGuide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
