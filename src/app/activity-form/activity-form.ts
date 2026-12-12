import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { Activity } from '../models/activity';
import { ActivityNew } from '../models/activity-new';
import { ActivityTypes } from '../models/activity-type';
import { Monitor } from '../models/monitor';
import { ActivityTypeService } from '../services/activity-type-service';
import { MonitorsService } from '../services/monitors-service';

@Component({
  selector: 'app-activity-form',
  templateUrl: './activity-form.html',
  styleUrl: './activity-form.scss',
})
export class ActivityForm implements OnInit {
  private tiposService = inject(ActivityTypeService);
  private monitoresService = inject(MonitorsService);

  fecha = input.required<string>();     // '2026-11-27'
  inicio = input.required<string>();    // '10:00'
  fin = input.required<string>();       // '11:30'
  activity = input<Activity>();         // solo si se edita

  aceptar = output<ActivityNew>();
  cancelar = output<void>();

  tipos = signal<ActivityTypes[]>([]);
  monitores = signal<Monitor[]>([]);
  tipoId = signal<number | null>(null);
  monitorIds = signal<(number | null)[]>([]);

  numMonitores = computed(() => {
    const tipo = this.tipos().find(t => t.id === this.tipoId());
    return tipo ? tipo['number-monitors'] : 0;
  });

  valido = computed(() =>
    this.tipoId() !== null &&
    this.monitorIds().length > 0 &&
    this.monitorIds().every(id => id !== null)
  );

  ngOnInit() {
    this.tiposService.listarTipoActividad().subscribe(t => this.tipos.set(t));
    this.monitoresService.listarMonitor().subscribe(m => this.monitores.set(m));

    const a = this.activity();
    if (a) {
      this.tipoId.set(a.activity_type.id);
      this.monitorIds.set(a.monitors.map(m => m.id!));
    }
  }

  elegirTipo(id: number) {
    this.tipoId.set(id);
    const n = this.numMonitores();
    this.monitorIds.set(Array(n).fill(null));
  }

  elegirMonitor(posicion: number, id: number) {
    this.monitorIds.update(lista => lista.map((m, i) => (i === posicion ? id : m)));
  }

  disponibles(posicion: number): Monitor[] {
  const elegidos = this.monitorIds().filter((id, i) => i !== posicion && id !== null);
  return this.monitores().filter(m => !elegidos.includes(m.id!));
}
  onAceptar() {
    this.aceptar.emit({
      activity_type_id: this.tipoId()!,
      monitors_id: this.monitorIds() as number[],
      date_start: `${this.fecha()}T${this.inicio()}:00`,
      date_end: `${this.fecha()}T${this.fin()}:00`,
    });
  }
}