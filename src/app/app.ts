import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Archivo } from './archivo/archivo';
import { Cv } from './cv/cv';
import { PERFIL } from './datos/perfil';
import { Placa } from './placa/placa';
import { Proyectos } from './proyectos/proyectos';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Archivo, Cv, Placa, Proyectos],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly perfil = PERFIL;
  protected readonly secciones = [
    { id: 'proyectos', nombre: 'Proyectos' },
    { id: 'mas', nombre: 'Más trabajos' },
    { id: 'cv', nombre: 'CV' },
    { id: 'contacto', nombre: 'Contacto' },
  ];
  protected readonly copiado = signal<'no' | 'si' | 'error'>('no');

  protected async copiarEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(PERFIL.email);
      this.copiado.set('si');
    } catch {
      this.copiado.set('error');
    }
    setTimeout(() => this.copiado.set('no'), 2500);
  }
}
