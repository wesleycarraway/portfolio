import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageViewer } from './image-viewer';

describe('ImageViewer', () => {
  let fixture: ComponentFixture<ImageViewer>;
  let dialog: HTMLDialogElement;
  let link: HTMLAnchorElement;

  const click = async (target: Element, init: MouseEventInit = {}) => {
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    await fixture.whenStable();
    return event;
  };

  beforeEach(async () => {
    // O jsdom não implementa abrir e fechar o dialog.
    HTMLDialogElement.prototype.showModal = function () {
      this.setAttribute('open', '');
    };
    HTMLDialogElement.prototype.close = function () {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    };
    fixture = TestBed.createComponent(ImageViewer);
    await fixture.whenStable();
    dialog = fixture.nativeElement.querySelector('dialog');

    link = document.createElement('a');
    link.href = '/desenhos/jonas.webp';
    link.innerHTML = '<img src="/desenhos/jonas.webp" width="650" height="912" alt="Um barco" />';
    document.body.append(link);
  });

  afterEach(() => link.remove());

  it('should open the image over the page instead of leaving it', async () => {
    const event = await click(link.querySelector('img')!);
    expect(event.defaultPrevented).toBe(true);
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector('img')?.getAttribute('src')).toBe('/desenhos/jonas.webp');
    expect(dialog.querySelector('img')?.alt).toBe('Um barco');
  });

  it('should close from the button and from the area around the image', async () => {
    for (const selector of ['button', 'div']) {
      await click(link);
      expect(dialog.open).toBe(true);
      await click(dialog.querySelector(selector)!);
      expect(dialog.open).toBe(false);
      expect(dialog.querySelector('img')).toBeNull();
    }
  });

  it('should stay open when the image itself is clicked', async () => {
    await click(link);
    await click(dialog.querySelector('img')!);
    expect(dialog.open).toBe(true);
  });

  it('should let ctrl+click open a new tab', async () => {
    const event = await click(link, { ctrlKey: true });
    expect(event.defaultPrevented).toBe(false);
    expect(dialog.open).toBe(false);
  });
});
