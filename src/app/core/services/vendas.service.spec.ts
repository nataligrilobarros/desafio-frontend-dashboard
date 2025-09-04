import { TestBed } from '@angular/core/testing';
import { VendasService } from './vendas.service';

describe('VendasService', () => {
  let service: VendasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendasService);
  });

  it('deve validar cabeçalho correto', () => {
    const csv = 'produto,quantidade,preco_unitario\nA,1,10.00';
    expect(() => service.validarCabecalho(csv)).not.toThrow();
  });

  it('deve lançar erro para cabeçalho inválido', () => {
    const csv = 'prod,quant,preco\nA,1,10.00';
    expect(() => service.validarCabecalho(csv)).toThrow();
  });

  it('deve fazer parse e agregar corretamente', () => {
    const csv = 'produto,quantidade,preco_unitario\nCamiseta,3,49.90\nCalça,2,99.90\nCamiseta,1,49.90';
    const vendas = service.parseCsv(csv);
    expect(vendas.length).toBe(3);
    const agg = service.agregarPorProduto(vendas);
    const cam = agg.find(a => a.produto === 'Camiseta')!;
    expect(cam.quantidade).toBe(4);
    expect(Math.round(cam.valor_total)).toBe(Math.round(4 * 49.90));
  });

  it('deve calcular total geral e produto mais vendido', () => {
    const csv = 'produto,quantidade,preco_unitario\nCamiseta,3,10\nTênis,1,100';
    const vendas = service.parseCsv(csv);
    const agg = service.agregarPorProduto(vendas);
    expect(service.totalGeral(agg)).toBeCloseTo(130);
    expect(service.produtoMaisVendido(agg)?.produto).toBe('Camiseta');
  });
});
