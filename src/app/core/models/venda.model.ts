export interface Venda {
  produto: string;
  quantidade: number;
  preco_unitario: number;
  valor_total: number;
  linha?: number; // linha no CSV
}

export interface VendaAgregada {
  produto: string;
  quantidade: number;
  valor_total: number;
}
