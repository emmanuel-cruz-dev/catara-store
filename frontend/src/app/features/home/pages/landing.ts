import { Component } from '@angular/core';

import { ProductSearchBar, FeaturedProducts } from '../../product';
import { Hero, Newsletter } from '../components';

@Component({
  selector: 'app-landing',
  imports: [ProductSearchBar, FeaturedProducts, Hero, Newsletter],
  templateUrl: './landing.html',
})
export class Landing {}
