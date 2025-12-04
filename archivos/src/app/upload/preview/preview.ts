import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-preview',
  imports: [CommonModule],
  templateUrl: './preview.html',
  styleUrl: './preview.scss',
})
export class Preview {
file: File | undefined;
  isLoading: boolean = false;
  previewUrl: string = '';

  constructor(private http: HttpClient) {}

  onFileSelected(input: HTMLInputElement) {
    if (input.files && input.files.length === 1) {
      this.file = input.files[0];
      console.log(this.file);
      if (this.previewUrl) {
        URL.revokeObjectURL(this.previewUrl); // Limpiar anterior para evitar memory-leak 
      }
      this.previewUrl = URL.createObjectURL(this.file);
    } else {
      console.log('Seleccion invalida. Debes seleccionar solo un archivo')
    }
  }

  clearFile(input: HTMLInputElement) {
    if (this.file) {
      this.file = undefined;
      input.value = '';
      this.previewUrl = '';
    }
  }

  triggerUpload(input: HTMLInputElement) {
    input.click();
  }

  upload() {
    if (!this.file) return;

    this.isLoading = true;
    const formData = new FormData();
    formData.append('image', this.file);

    this.http.post('http://localhost:3000/upload', formData).subscribe({
      next: () => {
        alert('El archivo se subio correctamente')
      },
      error: () => {
        alert('Ocurrio un error. Intenta nuevamente')
      }
    });
  }
}
