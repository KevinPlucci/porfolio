import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DESCARGA_CV, PERFIL } from '../datos/perfil';

@Component({
  selector: 'app-experiencia',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experiencia.html',
  styleUrl: './experiencia.scss',
})
export class Experiencia {
  protected readonly perfil = PERFIL;
  protected readonly cv = DESCARGA_CV;
}
