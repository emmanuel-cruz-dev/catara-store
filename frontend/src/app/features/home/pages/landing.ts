import { Component } from '@angular/core';

import { ProductSearchBar, FeaturedProducts } from '../../product';

@Component({
  selector: 'app-landing',
  imports: [ProductSearchBar, FeaturedProducts],
  templateUrl: './landing.html',
})
export class Landing {}
