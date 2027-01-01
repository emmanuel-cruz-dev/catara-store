import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AccordionModule } from 'primeng/accordion';
import { PIcon } from '@primeicons/angular/p-icon';

@Component({
  selector: 'app-seller-faq',
  imports: [RouterModule, AccordionModule, PIcon],
  templateUrl: './seller-faq.html',
})
export class SellerFaq {
  readonly faqs = [
    {
      question: '¿Cómo funciona la compra en distintas tiendas a la vez?',
      answer:
        'Puedes sumar productos de varios vendedores en un solo carrito y pagar una única vez. En el checkout verás el detalle agrupado por tienda con su envío correspondiente.',
    },
    {
      question: '¿Cuándo recibo mi pedido y cómo hago el seguimiento?',
      answer:
        'El plazo estimado depende de cada vendedor y método de envío. Una vez despachado, vas a poder ver el estado desde tu panel de compras.',
    },
    {
      question: '¿Qué respaldo tengo si un producto no llega como esperaba?',
      answer:
        'Contás con cobros protegidos y un canal de reclamo dentro de la plataforma para revisar devoluciones, faltantes o inconvenientes con el envío.',
    },
    {
      question: '¿Qué necesito para abrir mi tienda como vendedor?',
      answer:
        'Solo necesitás completar los datos básicos de tu cuenta, configurar tus medios de cobro y publicar tu primer catálogo para empezar a recibir pedidos.',
    },
  ];
}
