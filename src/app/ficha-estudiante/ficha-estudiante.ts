import { Component, signal, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha-estudiante',
  imports: [FormsModule],
  templateUrl: './ficha-estudiante.html',
  styleUrl: './ficha-estudiante.css'
})
export class FichaEstudianteComponent {

  @Output() colorCambiado = new EventEmitter<string>();

  protected nombre = '';
  protected codigo = '';
  protected programa = '';
  protected semestre = 1;
  protected correo = '';
  protected tieneBeca = false;

  protected _colorFavorito = '#ff0000';

  get colorFavorito(): string {
    return this._colorFavorito;
  }

  set colorFavorito(valor: string) {
    this._colorFavorito = valor;
    this.colorCambiado.emit(valor);
  }

  protected readonly contadorGuardados = signal(0);
  protected readonly mensajeEstado = signal('Sin guardar');

  correoValido(): boolean {
    return this.correo.endsWith('@unipaz.edu.co');
  }

  guardar(): void {
    this.contadorGuardados.update(v => v + 1);
    this.mensajeEstado.set('Guardado ✓');
    console.log({
      nombre: this.nombre,
      codigo: this.codigo,
      programa: this.programa,
      semestre: this.semestre,
      correo: this.correo,
      tieneBeca: this.tieneBeca,
      colorFavorito: this._colorFavorito
    });
  }

  limpiar(): void {
    this.nombre = '';
    this.codigo = '';
    this.programa = '';
    this.semestre = 1;
    this.correo = '';
    this.tieneBeca = false;
    this._colorFavorito = '#fffff';
    this.colorCambiado.emit('#ffff');
    this.mensajeEstado.set('Sin guardar');
  }
}