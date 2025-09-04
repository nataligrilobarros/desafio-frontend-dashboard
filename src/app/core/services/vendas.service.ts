import { Injectable } from '@angular/core';
import { Venda, VendaAgregada } from '../models/venda.model';

@Injectable({ providedIn: 'root' })
export class VendasService {
  private readonly HEADER = 'produto,quantidade,preco_unitario';

  validarCabecalho(conteudo: string): void {
    const [firstLine] = conteudo.trim().split(/\r?\n/);
    if (!firstLine || firstLine.trim().toLowerCase() !== this.HEADER) {
      throw new Error('Cabeçalho inválido. Esperado: ' + this.HEADER);
    }
  }

  parseCsv(conteudo: string): Venda[] {
    const linhas = conteudo.trim().split(/\r?\n/);
    // remove header
    linhas.shift();
    const vendas: Venda[] = [];

    linhas.forEach((linha, idx) => {
      if (!linha || !linha.trim()) {
        return;
      }
      const partes = linha.split(',');
      if (partes.length !== 3) {
        throw new Error(`Linha ${idx + 2}: formato inválido`);
      }
      const produto = partes[0].trim();
      const quantidade = Number(partes[1]);
      const preco = Number(partes[2].replace(',', '.'));
      if (!produto) throw new Error(`Linha ${idx + 2}: produto vazio`);
      if (!Number.isFinite(quantidade)) throw new Error(`Linha ${idx + 2}: quantidade inválida`);
      if (!Number.isFinite(preco)) throw new Error(`Linha ${idx + 2}: preço inválido`);

      const valor_total = quantidade * preco;
      vendas.push({ produto, quantidade, preco_unitario: preco, valor_total, linha: idx + 2 });
    });

    return vendas;
  }

  agregarPorProduto(vendas: Venda[]): VendaAgregada[] {
    const mapa = new Map<string, VendaAgregada>();
    for (const v of vendas) {
      const atual = mapa.get(v.produto) || { produto: v.produto, quantidade: 0, valor_total: 0 };
      atual.quantidade += v.quantidade;
      atual.valor_total += v.valor_total;
      mapa.set(v.produto, atual);
    }
    return Array.from(mapa.values()).sort((a, b) => a.produto.localeCompare(b.produto));
  }

  totalGeral(agregados: VendaAgregada[]): number {
    return agregados.reduce((acc, it) => acc + it.valor_total, 0);
  }

  produtoMaisVendido(agregados: VendaAgregada[]): VendaAgregada | null {
    if (!agregados.length) return null;
    return agregados.reduce((max, it) => it.quantidade > max.quantidade ? it : max, agregados[0]);
  }
}
