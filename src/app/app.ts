import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ImageViewer } from './image-viewer/image-viewer';

@Component({
  selector: 'app-root',
  imports: [ImageViewer, RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly year = new Date().getFullYear();

  // Com <base href="/">, o href "#conteudo" levaria para a home; por isso o foco vai pelo clique.
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
