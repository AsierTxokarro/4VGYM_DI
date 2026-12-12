import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel {
  total = input.required<number>();
  visibles = input.required<number>();
  inicio = input.required<number>();

  mover = output<number>();   // emite la nueva posición

  puedeRetroceder = computed(() => this.inicio() > 0);
  puedeAvanzar = computed(() => this.inicio() + this.visibles() < this.total());
}