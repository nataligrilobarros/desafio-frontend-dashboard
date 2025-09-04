import { Component, Input } from '@angular/core';
import { Venda } from 'src/app/core/models/venda.model';

@Component({
  selector: 'app-detalhe',
  templateUrl: './detalhe.component.html'
})
export class DetalheComponent {
  @Input() produto = '';
  @Input() vendas: Venda[] = [];
}
