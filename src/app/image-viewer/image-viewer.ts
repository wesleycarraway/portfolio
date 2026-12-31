import { Component, ElementRef, signal, viewChild } from '@angular/core';

interface ViewerImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly fitWidth: string;
  readonly phoneWidth: string;
}

/**
 * Abre em cima da página as imagens que estão dentro de um link para o próprio arquivo.
 * Sem JavaScript, o link continua levando ao arquivo.
 */
@Component({
  selector: 'app-image-viewer',
  templateUrl: './image-viewer.html',
  host: {
    '(document:click)': 'openFromClick($event)',
    '(window:popstate)': 'close()',
  },
})
export class ImageViewer {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly image = signal<ViewerImage | null>(null);

  protected openFromClick(event: MouseEvent): void {
    const opensElsewhere = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    if (opensElsewhere || !(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>('a[href$=".webp"]');
    const thumbnail = link?.querySelector('img');
    if (!link || !thumbnail) return;

    event.preventDefault();
    const width = Number(thumbnail.getAttribute('width'));
    const height = Number(thumbnail.getAttribute('height'));
    // Arquivos pequenos crescem até o dobro, para a versão ampliada nunca ser menor que a da página.
    const maxWidth = Math.max(width, Math.min(width * 2, 640));
    const size = (available: string) =>
      `min(${available}, (100dvh - 6rem) * ${width / height}, ${maxWidth}px)`;
    const fitWidth = size('100vw - 2rem');
    this.image.set({
      src: link.getAttribute('href') ?? '',
      alt: thumbnail.alt,
      width,
      height,
      fitWidth,
      // No celular, uma tela larga caberia no mesmo tamanho da página; maior, ela rola para o lado.
      phoneWidth: width > height ? size('220vw') : fitWidth,
    });
    this.dialog().nativeElement.showModal();
  }

  protected closeFromBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }

  protected close(): void {
    const dialog = this.dialog().nativeElement;
    if (dialog.open) dialog.close();
  }
}
