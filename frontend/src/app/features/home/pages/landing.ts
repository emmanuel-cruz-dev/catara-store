import { Component } from '@angular/core';

import { ProductSearchBar } from '../../product';

@Component({
  selector: 'app-landing',
  imports: [ProductSearchBar],
  templateUrl: './landing.html',
})
export class Landing {}
