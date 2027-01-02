import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { PIcon } from '@primeicons/angular/p-icon';
import { TooltipModule } from 'primeng/tooltip';

import { ProductSearchBar } from '../../../features/product';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, PIcon, TooltipModule, ProductSearchBar],
  templateUrl: './header.html',
})
export class Header {
  items: MenuItem[] = [
    { label: 'Inicio', icon: 'home', routerLink: '/' },
    { label: 'Productos', icon: 'box', routerLink: '/products' },
    { label: 'Contacto', icon: 'envelope', routerLink: '/contact' },
  ];
}
