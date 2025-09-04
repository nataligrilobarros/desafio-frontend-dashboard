import { Component, TemplateRef, ViewChild } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { Venda, VendaAgregada } from 'src/app/core/models/venda.model';
import { VendasService } from 'src/app/core/services/vendas.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  rawVendas: Venda[] = [];
  agregados: VendaAgregada[] = [];
  filtro = '';
  alertMsg = '';
  alertType: 'success' | 'danger' | '' = '';
  modalRef?: BsModalRef;
  produtoSelecionado = '';
  vendasProdutoSelecionado: Venda[] = [];

  chartData: any;
  chartOptions: any;

  @ViewChild('detalheTpl') detalheTpl?: TemplateRef<any>;

  constructor(private vendasService: VendasService, private modal: BsModalService) {
    this.configChart();
  }

  private configChart() {
    this.chartOptions = {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        x: { title: { display: true, text: 'Produto' } },
        y: { title: { display: true, text: 'Quantidade' }, beginAtZero: true, precision: 0 }
      }
    };
  }

  onFileParsed(csv: string) {
    try {
      this.vendasService.validarCabecalho(csv);
      const vendas = this.vendasService.parseCsv(csv);
      this.rawVendas = vendas;
      this.recalcular();
      this.showAlert('Arquivo importado com sucesso!', 'success');
      localStorage.setItem('vendas_csv', csv);
    } catch (e: any) {
      this.showAlert(e?.message || 'Erro ao processar CSV', 'danger');
    }
  }

  ngOnInit() {
    const salvo = localStorage.getItem('vendas_csv');
    if (salvo) {
      try {
        this.vendasService.validarCabecalho(salvo);
        this.rawVendas = this.vendasService.parseCsv(salvo);
        this.recalcular();
        this.showAlert('CSV restaurado do navegador.', 'success');
      } catch {
      }
    }
  }

  get totalGeral(): number {
    return this.vendasService.totalGeral(this.agregados);
  }

  get produtoTop(): VendaAgregada | null {
    return this.vendasService.produtoMaisVendido(this.agregados);
  }

  aplicarFiltro(value: string) {
    this.filtro = value.toLowerCase();
  }

  get agregadosFiltrados(): VendaAgregada[] {
    if (!this.filtro) return this.agregados;
    return this.agregados.filter(a => a.produto.toLowerCase().includes(this.filtro));
  }

  abrirDetalhe(produto: string) {
    this.produtoSelecionado = produto;
    this.vendasProdutoSelecionado = this.rawVendas.filter(v => v.produto === produto);
    if (this.detalheTpl) {
      this.modalRef = this.modal.show(this.detalheTpl, { class: 'modal-lg' });
    }
  }

  private showAlert(msg: string, type: 'success' | 'danger') {
    this.alertMsg = msg;
    this.alertType = type;
    setTimeout(() => { this.alertMsg = ''; this.alertType = ''; }, 4000);
  }

  private recalcular() {
    this.agregados = this.vendasService.agregarPorProduto(this.rawVendas);
    this.chartData = {
      labels: this.agregados.map(a => a.produto),
      datasets: [
        { type: 'bar', label: 'Quantidade', data: this.agregados.map(a => a.quantidade) }
      ]
    };
  }

     resetarUpload() {
  // fecha modal, se estiver aberto
  if (this.modalRef) {
    this.modalRef.hide();
  }

  // limpa estados de dados
  this.rawVendas = [];
  this.agregados = [];

  // limpa UI / filtros / gráficos
  this.filtro = '';
  this.chartData = undefined;
  this.alertMsg = '';
  this.alertType = '';

  // limpa seleção de produto
  this.produtoSelecionado = '';
  this.vendasProdutoSelecionado = [];

  // limpa persistência opcional
  localStorage.removeItem('vendas_csv');

  // (opcional) rolar pro topo
  // window.scrollTo({ top: 0, behavior: 'smooth' });
}
}
