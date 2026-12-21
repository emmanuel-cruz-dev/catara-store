import { Component, HostListener, signal } from '@angular/core';
import { PIcon } from '@primeicons/angular/p-icon';

@Component({
  selector: 'app-scroll-to-top',
  imports: [PIcon],
  templateUrl: './scroll-to-top.html',
})
export class ScrollToTop {
  visible = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.visible.set(window.scrollY > 400);
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
