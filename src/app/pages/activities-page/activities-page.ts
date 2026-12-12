import { Component, OnInit, signal } from '@angular/core';
import { Activity } from '../../models/activity';
import { ActivitiesService } from '../../services/activities-service';
import { ActivityCard } from '../../activity-card/activity-card';
import { ActivitySlot } from '../../activity-slot/activity-slot';
import { DateSelector } from '../../date-selector/date-selector';
import { ActivityNew } from '../../models/activity-new';
import { Modal } from '../../modal/modal';
import { ActivityForm } from '../../activity-form/activity-form';
import { ConfirmDialog } from '../../confirm-dialog/confirm-dialog';
import { Calendar } from '../../calendar/calendar';

@Component({
  imports: [ActivitySlot, DateSelector, Modal, ActivityForm, ConfirmDialog, Calendar],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage implements OnInit{

  bloqueActual = signal<{ inicio: string; fin: string } | null>(null);
  editando = signal<Activity | null>(null);
  porBorrar = signal<Activity | null>(null);

   readonly bloquesHoras = [
    {inicio: '10:00', fin:'11:30'},
    {inicio: '13:30', fin:'15:00'},
    {inicio:'17:30', fin:'19:00'}
   ];
   activities = signal<Activity[]>([]);
   fecha = signal(new Date());

  constructor(private activitiesService: ActivitiesService) { }

  ngOnInit() {
    this.cargarActividades();
  }

  cargarActividades(){
    this.activitiesService.listarActividades()
    .subscribe({
      next: body => {
        this.activities.set(body);
      },
      error: error => console.error('Error al cargar las actividades', error)
    });
  }

   actividadDe(inicio: string) {
  const dia = this.fechaISO(this.fecha());
  return this.activities().find(a =>
    a.date_start.slice(0, 10) === dia &&
    a.date_start.slice(11, 16) === inicio
  );
}

 fechaISO(f: Date): string {
  const mes = String(f.getMonth() + 1).padStart(2, '0');
  const dia = String(f.getDate()).padStart(2, '0');
  return `${f.getFullYear()}-${mes}-${dia}`;
}

  onBorrar(activity: Activity) {
  this.porBorrar.set(activity);   // solo abre el diálogo
}

confirmarBorrado() {
  const a = this.porBorrar();
  if (!a) return;

  this.activitiesService.borrarActividad(a.id).subscribe({
    next: () => {
      this.porBorrar.set(null);
      this.cargarActividades();
    },
    error: e => console.error('Error al borrar la actividad', e),
  });
}
  onAnadir(bloque: { inicio: string; fin: string }) {
  this.editando.set(null);
  this.bloqueActual.set(bloque);
}

onEditar(activity: Activity) {
  this.editando.set(activity);
  this.bloqueActual.set(
    this.bloquesHoras.find(b => b.inicio === activity.date_start.slice(11, 16)) ?? null
  );
}
cambiarFecha(nueva: Date) {
  this.fecha.set(nueva);
}

cerrarForm() {
  this.bloqueActual.set(null);
  this.editando.set(null);
}

guardar(nueva: ActivityNew) {
  const editada = this.editando();
  const peticion = editada
    ? this.activitiesService.editarActividad(editada.id, nueva)
    : this.activitiesService.anadirActividad(nueva);

  peticion.subscribe({
    next: () => { this.cerrarForm(); this.cargarActividades(); },
    error: e => console.error('Error al guardar la actividad', e),
  });
}
}
