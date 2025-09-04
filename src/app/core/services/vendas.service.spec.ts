import { TestBed } from '@angular/core/testing';
import { VendasService } from './vendas.service';
import { Venda, VendaAgregada } from '../models/venda.model';

describe('VendasService (de acordo com a sua implementação)', () => {
  let service: VendasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendasService);
  });

  describe('validarCabecalho', () => {
    it('não deve lançar erro com cabeçalho válido', () => {
      const csv = 'produto,quantidade,preco_unitario\nA,1,10.00';
      expect(() => service.validarCabecalho(csv)).not.toThrow();
    });

    it('deve lançar erro com cabeçalho inválido', () => {
      const csv = 'prod,quant,preco\nA,1,10.00';
      expect(() => service.validarCabecalho(csv)).toThrowError();
    });
  });

  describe('parseCsv', () => {
    it('deve converter linhas em vendas com valor_total calculado', () => {
      const csv = 'produto,quantidade,preco_unitario\nCamiseta,2,50\nTênis,1,200';
      const vendas = service.parseCsv(csv);

      expect(vendas.length).toBe(2);
      expect(vendas[0]).toEqual(
        jasmine.objectContaining<Venda>({
          produto: 'Camiseta',
          quantidade: 2,
          preco_unitario: 50,
          valor_total: 100,
        })
      );
      expect(vendas[1].valor_total).toBe(200);
    });

    it('deve aceitar preço com vírgula (pt-BR)', () => {
      const csv = 'produto,quantidade,preco_unitario\nCamiseta,3,49,90';
      const vendas = service.parseCsv(csv);
      expect(vendas[0].preco_unitario).toBeCloseTo(49.90, 2);
      expect(vendas[0].valor_total).toBeCloseTo(3 * 49.90, 2);
    });

    it('deve lançar erro para linha malformada (qtd de colunas < 3)', () => {
      const csv = 'produto,quantidade,preco_unitario\nLinhaErrada,1';
      expect(() => service.parseCsv(csv)).toThrowError();
    });
  });

  describe('agregarPorProduto', () => {
    it('deve agregar quantidades e valores por produto e ordenar por nome', () => {
      const vendas: Venda[] = [
        { produto: 'Camiseta', quantidade: 3, preco_unitario: 50, valor_total: 150, linha: 2 },
        { produto: 'Calça',    quantidade: 1, preco_unitario: 100, valor_total: 100, linha: 3 },
        { produto: 'Camiseta', quantidade: 1, preco_unitario: 50, valor_total: 50,  linha: 4 },
      ];

      const agg = service.agregarPorProduto(vendas);
      expect(agg.length).toBe(2);

      const camis = agg.find(a => a.produto === 'Camiseta')!;
      expect(camis.quantidade).toBe(4);
      expect(camis.valor_total).toBe(200);

      const nomes = agg.map(a => a.produto);
      expect(nomes).toEqual([...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR')));
    });
  });

  describe('totalGeral', () => {
    it('deve somar o valor_total de todos os agregados', () => {
      const agregados: VendaAgregada[] = [
        { produto: 'Camiseta', quantidade: 4, valor_total: 200 },
        { produto: 'Calça',    quantidade: 1, valor_total: 100 },
      ];
      expect(service.totalGeral(agregados)).toBe(300);
    });
  });

  describe('produtoMaisVendido', () => {
    it('deve retornar null quando vazio', () => {
      expect(service.produtoMaisVendido([])).toBeNull();
    });

    it('deve retornar o produto com maior quantidade', () => {
      const agregados: VendaAgregada[] = [
        { produto: 'Camiseta', quantidade: 4, valor_total: 200 },
        { produto: 'Calça',    quantidade: 2, valor_total: 200 },
      ];
      const top = service.produtoMaisVendido(agregados);
      expect(top?.produto).toBe('Camiseta');
      expect(top?.quantidade).toBe(4);
    });
  });
});