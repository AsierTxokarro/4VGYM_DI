import { Component, input, output } from '@angular/core';
import { Activity } from '../models/activity';
import { ActivityCard } from '../activity-card/activity-card';

@Component({
  imports: [ActivityCard],
  selector: 'app-activity-slot',
  styleUrl: './activity-slot.scss',
  templateUrl: './activity-slot.html',
})
export class ActivitySlot {

  activity = input<Activity>();
  horaEmpieza = input.required<string>();
  horaTermina = input.required<string>();

  borrar = output<Activity>();
  editar = output<Activity>();
  anadir = output<void>();
}