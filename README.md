# Desafio Frontend - Dashboard de Vendas (Angular 13)

Este repositório contém a solução para o desafio de frontend proposto, implementado em **Angular 13**, com uso de **PrimeNG**, **ngx-bootstrap** e **Chart.js**.

## 🎯 Objetivo do desafio
- Criar um **Dashboard de Vendas** que permita:
  - Upload de arquivo **CSV** contendo as vendas
  - Parse manual do CSV utilizando **FileReader** + `split`
  - Agregação dos dados (quantidade e valor total por produto)
  - Exibição em:
    - **Tabela** paginada, ordenável e filtrável
    - **Gráfico de barras** (produtos x valores)
    - **KPIs** (total geral e produto mais vendido)
  - Exibição de **detalhes em modal** para cada produto
  - Alertas de sucesso/erro e validações de formato

---

## 🛠️ Tecnologias utilizadas
- [Angular 13](https://angular.io/)  
- [PrimeNG 13](https://www.primefaces.org/primeng/) – tabela, gráfico, componentes visuais  
- [PrimeIcons](https://www.primefaces.org/primeicons/) – ícones  
- [ngx-bootstrap 6.2.0](https://valor-software.com/ngx-bootstrap/) – modais e alerts  
- [Chart.js 3](https://www.chartjs.org/) – gráficos  
- [Bootstrap 4.6](https://getbootstrap.com/) – grid e layout responsivo  

---

## 🚀 Como rodar o projeto

### Pré-requisitos
- Node.js v14.x ou v16.x  
- Angular CLI 13

### Passos
```bash
# instale as dependências
npm install

# rode a aplicação
npm start

## 🧪 Testes Unitários

Foram implementados testes unitários em **Jasmine/Karma** para o `VendasService`, garantindo a corretude da lógica central do desafio:

- ✅ Validação de cabeçalho CSV (válido e inválido)  
- ✅ Parse manual de CSV para objetos de venda  
- ✅ Tratamento de erros em linhas malformadas  
- ✅ Aceitação de valores com vírgula (formato pt-BR)  
- ✅ Agregação por produto (quantidade e valor total)  
- ✅ Ordenação alfabética dos produtos agregados  
- ✅ Cálculo do **total geral** de vendas  
- ✅ Identificação do **produto mais vendido**  
- ✅ Caso de borda: lista vazia retorna `null` no produto mais vendido  

### Como executar os testes
No terminal, rode:
```bash
npm test