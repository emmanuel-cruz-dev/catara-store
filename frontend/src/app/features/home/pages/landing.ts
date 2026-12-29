import { Component } from '@angular/core';

import { ProductSearchBar, FeaturedProducts } from '../../product';
import { Hero, Faq, Newsletter } from '../components';

@Component({
  selector: 'app-landing',
  imports: [ProductSearchBar, Hero, FeaturedProducts, Faq, Newsletter],
  templateUrl: './landing.html',
})
export class Landing {}
