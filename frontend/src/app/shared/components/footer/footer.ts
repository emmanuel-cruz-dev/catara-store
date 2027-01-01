import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FooterLink {
  label: string;
  routerLink: string;
  queryParams?: Record<string, string>;
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  readonly columns: { title: string; links: FooterLink[] }[] = [
    {
      title: 'Categorías',
      links: [
        {
          label: 'Ropa femenina',
          routerLink: '/products',
          queryParams: { category: 'ropa-femenina' },
        },
        {
          label: 'Ropa masculina',
          routerLink: '/products',
          queryParams: { category: 'ropa-masculina' },
        },
        {
          label: 'Celulares y electrónica',
          routerLink: '/products',
          queryParams: { category: 'electronica' },
        },
        {
          label: 'Electrodomésticos',
          routerLink: '/products',
          queryParams: { category: 'electrodomesticos' },
        },
      ],
    },
    {
      title: 'Ayuda y tiendas',
      links: [
        { label: 'Centro de ayuda y FAQs', routerLink: '/help' },
        { label: 'Alta de tiendas (Vender)', routerLink: '/sell' },
        { label: 'Moderación y políticas', routerLink: '/policies' },
        { label: 'Términos y privacidad', routerLink: '/terms' },
      ],
    },
  ];

  subscribe(event: Event, input: HTMLInputElement): void {
    event.preventDefault();
    const email = input.value.trim();
    if (!email) return;

    console.log('Suscripción:', email);
    input.value = '';
  }
}
