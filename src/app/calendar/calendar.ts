import { Component, computed, effect, input, output, signal } from '@angular/core';

interface Dia {
  fecha: Date;
  delMes: boolean;   // false = día de relleno del mes anterior/siguiente
}

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {

  private readonly meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  readonly diasSemana = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  fecha = input.required<Date>();
  fechaChange = output<Date>();

  mesVisible = signal(new Date());     // siempre el día 1 del mes que se ve

  titulo = computed(() => {
    const m = this.mesVisible();
    return `${this.meses[m.getMonth()]} ${m.getFullYear()}`;
  });

  dias = computed<Dia[]>(() => {
    const m = this.mesVisible();
    // getDay(): 0 = domingo. se pasa a lunes = 0"
    const desfase = (m.getDay() + 6) % 7;
    const resultado: Dia[] = [];
    for (let i = 0; i < 42; i++) {   // 6 filas x 7 columnas
      const f = new Date(m.getFullYear(), m.getMonth(), 1 - desfase + i);
      resultado.push({ fecha: f, delMes: f.getMonth() === m.getMonth() });
    }
    return resultado;
  });

  constructor() {
    // Cuando cambia la fecha desde fuera (flechas « »), el calendario salta a ese mes
    effect(() => {
      const f = this.fecha();
      this.mesVisible.set(new Date(f.getFullYear(), f.getMonth(), 1));
    });
  }

  cambiarMes(n: number) {
    const m = this.mesVisible();
    this.mesVisible.set(new Date(m.getFullYear(), m.getMonth() + n, 1));
  }

  elegir(dia: Dia) {
    this.fechaChange.emit(dia.fecha);
  }

  esSeleccionada(f: Date): boolean {
    const s = this.fecha();
    return f.getFullYear() === s.getFullYear()
        && f.getMonth() === s.getMonth()
        && f.getDate() === s.getDate();
  }
}