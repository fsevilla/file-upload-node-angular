import { Component } from '@angular/core';
import { Simple } from "./upload/simple/simple";
import { Preview } from "./upload/preview/preview";
import { DragNDrop } from "./upload/drag-ndrop/drag-ndrop";

@Component({
  selector: 'app-root',
  imports: [Simple, Preview, DragNDrop],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
