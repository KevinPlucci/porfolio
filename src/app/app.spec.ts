import { TestBed } from '@angular/core/testing';
import { existsSync } from 'node:fs';
import { App } from './app';
import { PERFIL } from './datos/perfil';
import { PROYECTOS } from './datos/proyectos';
import { Senal } from './nucleo/senal';

describe('Portfolio', () => {
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  });

  async function montar() {
    const f = TestBed.createComponent(App);
    await f.whenStable();
    return { f, el: f.nativeElement as HTMLElement };
  }

  it('muestra todos los proyectos y cada chip tiene su sección', async () => {
    const { el } = await montar();
    for (const p of PROYECTOS) {
      expect(el.querySelector(`#chip-${p.id}`)).toBeTruthy();
      expect(el.querySelector(`article#${p.id}`)?.textContent).toContain(p.nombre);
    }
  });

  it('cada proyecto muestra sus capturas o sus propias preguntas', async () => {
    const { el } = await montar();
    for (const p of PROYECTOS) {
      expect(p.capturas.length > 0 || !!p.preguntas, p.id).toBe(true);
    }
    expect(el.querySelectorAll('.preguntas').length).toBe(1);
    expect(el.querySelector('article#km-masters .preguntas')?.textContent).toContain('Qué falta migrar');
  });

  it('las capturas declaradas existen', () => {
    for (const c of PROYECTOS.flatMap((p) => p.capturas)) {
      expect(existsSync(`public/img/${c.archivo}.webp`), c.archivo).toBe(true);
    }
  });

  it('al tocar una tecnología enciende solo los proyectos que la usan', async () => {
    const { f, el } = await montar();
    el.querySelector<HTMLButtonElement>('#tec-mongodb')!.click();
    await f.whenStable();
    const vivos = [...el.querySelectorAll('.chips .encendido')].map((b) => b.id);
    expect(vivos).toEqual(['chip-vestuario']);
    expect(el.querySelector('.lectura')?.textContent).toContain('Vestuario');
  });

  it('al tocar un proyecto enciende sus tecnologías', () => {
    const senal = TestBed.inject(Senal);
    senal.elegir({ clase: 'proyecto', id: 'clinica-online' });
    expect([...senal.tecnologiasEncendidas()]).toEqual(['angular', 'firebase']);
    expect(senal.pistaEncendida('firebase', 'sala-de-juegos')).toBe(false);
  });

  it('busca sin importar tildes ni mayúsculas', async () => {
    const { f, el } = await montar();
    const input = el.querySelector<HTMLInputElement>('#buscar')!;
    input.value = 'POKEMON';
    input.dispatchEvent(new Event('input'));
    await f.whenStable();
    expect(el.querySelectorAll('app-archivo li').length).toBe(1);
  });

  it('arranca con el título encendido y alimenta solo los proyectos de la carrera', async () => {
    const { el } = await montar();
    expect(el.querySelector('#titulo')?.getAttribute('aria-pressed')).toBe('true');
    const vivos = [...el.querySelectorAll('.chips .encendido')].map((b) => b.id);
    expect(vivos).toEqual(['chip-cine-avenida', 'chip-vestuario', 'chip-cyberia']);
    expect(el.querySelectorAll('.riel .viva').length).toBe(3);
  });

  it('una tecnología no enciende el riel del título', () => {
    const senal = TestBed.inject(Senal);
    senal.elegir({ clase: 'tecnologia', id: 'angular' });
    expect(senal.tituloEncendido()).toBe(false);
    senal.elegir({ clase: 'proyecto', id: 'cyberia' });
    expect(senal.tituloEncendido()).toBe(true);
  });

  it('ofrece el CV en PDF y no repite su detalle en la página', async () => {
    const { el } = await montar();
    expect(existsSync(`public/${PERFIL.cvPdf}`)).toBe(true);
    expect(el.querySelectorAll('a[download]').length).toBe(2);
    expect(el.querySelectorAll('app-experiencia li').length).toBe(PERFIL.experiencia.length);
    expect(el.textContent).not.toMatch(/\+54/);
  });
});
