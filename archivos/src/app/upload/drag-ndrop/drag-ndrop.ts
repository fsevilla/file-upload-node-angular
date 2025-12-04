import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-drag-ndrop',
  imports: [CommonModule],
  templateUrl: './drag-ndrop.html',
  styleUrl: './drag-ndrop.scss',
})
export class DragNDrop {

  isDragOver = false;
  file: File | undefined;

  constructor(private http: HttpClient) {}

  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(e: DragEvent) {
    e.preventDefault();
    this.isDragOver = false;
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.isDragOver = false;

    const file = e.dataTransfer?.files?.[0];

    if (file) {
      this.file = file;
    }
  }

  upload() {
    if (!this.file) return;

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
