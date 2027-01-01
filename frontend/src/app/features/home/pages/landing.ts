import { Component } from '@angular/core';

import { ProductSearchBar, FeaturedProducts } from '../../product';
import { Hero, SellerFaq } from '../components';

@Component({
  selector: 'app-landing',
  imports: [ProductSearchBar, Hero, FeaturedProducts, SellerFaq],
  templateUrl: './landing.html',
})
export class Landing {}
