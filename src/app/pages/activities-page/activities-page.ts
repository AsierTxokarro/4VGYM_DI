import { Component, OnInit, signal } from '@angular/core';
import { Activity } from '../../models/activity';
import { ActivitiesService } from '../../services/activities-service';
import { ActivityCard } from '../../activity-card/activity-card';
import { ActivitySlot } from '../../activity-slot/activity-slot';

@Component({
  imports: [ActivityCard, ActivitySlot],
  selector: 'app-activities-page',
  styleUrl: './activities-page.scss',
  templateUrl: './activities-page.html',
})
export class ActivitiesPage implements OnInit{

   activities = signal<Activity[]>([]);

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

   onBorrar(activity: Activity) {
    this.activitiesService.borrarActividad(activity.id).subscribe({
      next: () => this.cargarActividades(),
      error: error => console.error('Error al borrar la actividad', error)
    });
  }
  onEditar(activity: Activity) {
  console.log('Editar', activity);
}
}
