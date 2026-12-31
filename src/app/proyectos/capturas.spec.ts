import { TestBed } from '@angular/core/testing';
import { Capturas } from './capturas';

describe('Capturas', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function montar() {
    const f = TestBed.createComponent(Capturas);
    f.componentRef.setInput('nombre', 'Prueba');
    f.componentRef.setInput('capturas', ['a', 'b', 'c', 'd'].map((archivo) => ({ archivo, pie: archivo })));
    f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    const tira = el.querySelector<HTMLElement>('.tira')!;
    tira.scrollTo = vi.fn() as typeof tira.scrollTo;
    Object.defineProperty(tira, 'clientWidth', { value: 100 });
    return {
      tocar: (nombre: string) => {
        el.querySelector<HTMLButtonElement>(`[aria-label="Captura ${nombre} de Prueba"]`)!.click();
        f.detectChanges();
      },
      desplazar: (x: number) => {
        tira.scrollLeft = x;
        tira.dispatchEvent(new Event('scroll'));
        f.detectChanges();
      },
      frenar: () => {
        vi.advanceTimersByTime(500);
        f.detectChanges();
      },
      contador: () => el.querySelector('.pie .flechas')!.textContent!.trim(),
    };
  }

  it('el contador no retrocede durante la animación', () => {
    const c = montar();
    c.tocar('siguiente');
    c.desplazar(10);
    expect(c.contador()).toBe('2 de 4');
    c.desplazar(100);
    c.frenar();
    expect(c.contador()).toBe('2 de 4');
  });

  it('dos toques rápidos avanzan dos', () => {
    const c = montar();
    c.tocar('siguiente');
    c.desplazar(20);
    c.tocar('siguiente');
    c.desplazar(200);
    c.frenar();
    expect(c.contador()).toBe('3 de 4');
  });

  it('desde la primera, anterior va a la última', () => {
    const c = montar();
    c.tocar('anterior');
    expect(c.contador()).toBe('4 de 4');
  });

  it('al deslizar con el dedo toma la captura donde frena', () => {
    const c = montar();
    c.desplazar(290);
    c.frenar();
    expect(c.contador()).toBe('4 de 4');
  });
});
