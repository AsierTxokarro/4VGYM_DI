import { Component, OnInit, signal } from '@angular/core';
import { Activity } from '../../models/activity';
import { ActivitiesService } from '../../services/activities-service';
import { ActivityCard } from '../../activity-card/activity-card';
import { ActivitySlot } from '../../activity-slot/activity-slot';
import { DateSelector } from '../../date-selector/date-selector';

@Component({
  imports: [ActivityCard, ActivitySlot, DateSelector],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage implements OnInit{

   readonly bloquesHoras = [
    {inicio: '10:00', fin:'11:30'},
    {inicio: '13:30', fin:'15:00'},
    {inicio:'17:30', fin:'19:00'}
   ];
   activities = signal<Activity[]>([]);
   fecha = signal(new Date(2026, 10, 27)); // temporal: el día de tus datos de prueba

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

private fechaISO(f: Date): string {
  const mes = String(f.getMonth() + 1).padStart(2, '0');
  const dia = String(f.getDate()).padStart(2, '0');
  return `${f.getFullYear()}-${mes}-${dia}`;
}

   onBorrar(activity: Activity) {
    this.activitiesService.borrarActividad(activity.id).subscribe({
      next: () => this.cargarActividades(),
      error: error => console.error('Error al borrar la actividad', error)
    });
  }
  onEditar(activity: Activity) {
  console.log('Editar', activity);
}

cambiarFecha(nueva: Date) {
  this.fecha.set(nueva);
}
}
