import { Component, isDevMode } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { LayoutGuide, ScrollToTop } from '@shared';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ScrollToTop, LayoutGuide],
  templateUrl: './app.html',
})
export class App {
  protected readonly devMode = isDevMode();
}
