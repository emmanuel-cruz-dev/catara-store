import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ScrollToTop } from '@shared';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ScrollToTop],
  templateUrl: './app.html',
})
export class App {}
