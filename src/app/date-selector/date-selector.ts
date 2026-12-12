import { Component, computed, input, output, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-date-selector',
  styleUrl: './date-selector.scss',
  templateUrl: './date-selector.html',
})
export class DateSelector {

  private readonly meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  fecha = input.required<Date>();
  fechaChange = output<Date>();

  textoFecha = computed(() => {
    const f = this.fecha();
    return `${f.getDate()} ${this.meses[f.getMonth()]} ${f.getFullYear()}`;
  });

  anterior() {
    this.mover(-1);
  }

  siguiente() {
    this.mover(1);
  }

  private mover(dias: number) {
    const nueva = new Date(this.fecha());
    nueva.setDate(nueva.getDate() + dias);
    this.fechaChange.emit(nueva);
  }
}