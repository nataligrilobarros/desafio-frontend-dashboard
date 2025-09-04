import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss']
})
export class UploadComponent {
  @Output() fileParsed = new EventEmitter<string>();

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = (reader.result ?? '').toString();
      this.fileParsed.emit(text);
    };
    reader.onerror = () => {
      alert('Falha ao ler o arquivo.');
    };
    reader.readAsText(file, 'utf-8');
    input.value = '';
  }
}
