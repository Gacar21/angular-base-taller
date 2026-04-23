import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FichaEstudianteComponent } from './ficha-estudiante/ficha-estudiante';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, FichaEstudianteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Taller Data Binding');
  protected readonly estudiante = signal('Nombre del estudiante');
  protected readonly anio = signal(2026);
  protected readonly logoUrl = signal('https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif');
  protected readonly deshabilitado = signal(true);
  protected readonly contador = signal(0);
  protected nombreUsuario = '';
  protected fichaColor = '#fffff';

  actualizarColor(color: string): void {
    this.fichaColor = color;
  }

  nombreCompleto(): string {
    return `${this.estudiante()} — Unipaz ${this.anio()}`;
  }

  incrementar(): void {
    this.contador.update(v => v + 1);
  }

  decrementar(): void {
    this.contador.update(v => v - 1);
  }

  reiniciar(): void {
    this.contador.set(0);
  }

  toggleBoton(): void {
    this.deshabilitado.update(v => !v);
  }
}