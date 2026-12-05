import { Component, input, output } from '@angular/core';
import { Activity } from '../models/activity';


@Component({
  imports: [],
  selector: 'app-activity-card',
  styleUrl: './activity-card.scss',
  templateUrl: './activity-card.html',
})
export class ActivityCard {

  activity = input.required<Activity>();

   borrar = output<Activity>();
   editar = output<Activity>();

}
