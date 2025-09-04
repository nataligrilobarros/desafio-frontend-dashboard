import { Injectable } from '@angular/core';
import { Venda, VendaAgregada } from '../models/venda.model';

@Injectable({ providedIn: 'root' })
export class VendasService {

  /**
   * Valida o cabeçalho. Lança erro se não estiver exatamente no formato esperado.
   */
  validarCabecalho(conteudo: string): void {
    const [header] = (conteudo || '').split(/\r?\n/);
    const esperado = 'produto,quantidade,preco_unitario';
    if (!header || header.trim().toLowerCase() !== esperado) {
      throw new Error(`Cabeçalho inválido. Esperado: "${esperado}"`);
    }
  }

  /**
   * Parse manual do CSV:
   * - separa por linhas (LF/CRLF)
   * - aceita preço com vírgula decimal (ex.: 49,90) OU com ponto (49.90)
   * - calcula valor_total = quantidade * preco_unitario
   * - adiciona número da linha (1-based) no campo `linha`
   */
  parseCsv(conteudo: string): Venda[] {
    if (!conteudo) return [];

    const linhas = conteudo.split(/\r?\n/);
    if (!linhas.length) return [];

    // valida cabeçalho
    this.validarCabecalho(conteudo);

    const vendas: Venda[] = [];

    // começa na linha 2 (índice 1), pois 0 é o header
    for (let i = 1; i < linhas.length; i++) {
      const raw = linhas[i];
      if (!raw || !raw.trim()) continue; // ignora linhas vazias

      // split básico por vírgula. Se o preço vier como "49,90", o split produzirá 4 partes.
      const partes = raw.split(',');

      // precisa de pelo menos 3 campos (produto, quantidade, preco_unitario)
      if (partes.length < 3) {
        throw new Error(`Linha ${i + 1}: formato inválido`);
      }

      const produto = (partes[0] ?? '').trim();
      const qtdStr = (partes[1] ?? '').trim();

      // Junta o restante das colunas para recuperar o preço que pode conter vírgula
      let precoStr = partes.slice(2).join(',').trim();

      // Normalizações:
      // - remove separador de milhar "."
      // - troca vírgula decimal por ponto
      precoStr = precoStr.replace(/\./g, '').replace(',', '.');

      const quantidade = Number.parseInt(qtdStr, 10);
      const preco_unitario = Number.parseFloat(precoStr);

      if (!produto) throw new Error(`Linha ${i + 1}: produto vazio`);
      if (!Number.isFinite(quantidade) || quantidade < 0) {
        throw new Error(`Linha ${i + 1}: quantidade inválida`);
      }
      if (!Number.isFinite(preco_unitario) || preco_unitario < 0) {
        throw new Error(`Linha ${i + 1}: preço inválido`);
      }

      const valor_total = +(quantidade * preco_unitario).toFixed(2);

      vendas.push({
        produto,
        quantidade,
        preco_unitario,
        valor_total,
        linha: i + 1
      } as Venda);
    }

    return vendas;
  }

  /**
   * Soma por produto.
   */
  agregarPorProduto(vendas: Venda[]): VendaAgregada[] {
    const mapa = new Map<string, VendaAgregada>();
    for (const v of vendas || []) {
      const atual = mapa.get(v.produto) ?? { produto: v.produto, quantidade: 0, valor_total: 0 };
      atual.quantidade += v.quantidade;
      atual.valor_total = +(atual.valor_total + v.valor_total).toFixed(2);
      mapa.set(v.produto, atual);
    }

    // ordena alfabeticamente (locale pt-BR para acentos)
    return Array.from(mapa.values()).sort((a, b) =>
      a.produto.localeCompare(b.produto, 'pt-BR')
    );
  }

  totalGeral(agregados: VendaAgregada[]): number {
    return +(agregados || []).reduce((acc, a) => acc + a.valor_total, 0).toFixed(2);
  }

  /**
   * Retorna o agregado com MAIOR quantidade. Se vazio, retorna null.
   */
  produtoMaisVendido(agregados: VendaAgregada[]): VendaAgregada | null {
    if (!agregados || !agregados.length) return null;
    return agregados.reduce((max, cur) => (cur.quantidade > max.quantidade ? cur : max));
  }
}