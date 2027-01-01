import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SellerFaq } from './seller-faq';

describe('SellerFaq', () => {
  let component: SellerFaq;
  let fixture: ComponentFixture<SellerFaq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SellerFaq]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SellerFaq);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
