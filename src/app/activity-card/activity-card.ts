import { Component, computed, input, output } from '@angular/core';
import { Activity } from '../models/activity';


@Component({
  imports: [],
  selector: 'app-activity-card',
  styleUrl: './activity-card.scss',
  templateUrl: './activity-card.html',
})
export class ActivityCard {

  activity = input.required<Activity>();

  private readonly imagenes: Record<string, string> = {
  bodypump: '/img/bodypump.png',
  spinning: '/img/spinning.svg',
  pilates: '/img/pilates.svg',
};

imagenTipo = computed(() =>
  this.imagenes[this.activity().activity_type.name.toLowerCase()] ?? ''
);

   borrar = output<Activity>();
   editar = output<Activity>();

}
