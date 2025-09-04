import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ChartModule } from 'primeng/chart';
import { ModalModule } from 'ngx-bootstrap/modal';
import { AlertModule } from 'ngx-bootstrap/alert';
import { AppComponent } from './app.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { UploadComponent } from './features/dashboard/upload/upload.component';
import { DetalheComponent } from './features/dashboard/detalhe/detalhe.component';
import { CurrencyBrPipe } from './shared/pipes/currency-br.pipe';
import { PageHeaderComponent } from './shared/components/page-header/page-header.component';
import { FileUploadModule } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ScrollingModule } from '@angular/cdk/scrolling'; 

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    UploadComponent,
    DetalheComponent,
    CurrencyBrPipe,
    PageHeaderComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    TableModule,
    InputTextModule,
    FileUploadModule,
    ButtonModule,
    CardModule,
    ScrollingModule,
    ChartModule,
    ModalModule.forRoot(),
    AlertModule.forRoot()
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
