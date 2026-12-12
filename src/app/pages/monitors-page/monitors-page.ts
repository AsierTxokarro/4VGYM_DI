import { Component, computed, OnInit, signal } from '@angular/core';
import { MonitorCard } from '../../monitor-card/monitor-card';
import { SearchBar } from '../../search-bar/search-bar';
import { Carousel } from '../../carousel/carousel';
import { Monitor } from '../../models/monitor';
import { MonitorsService } from '../../services/monitors-service';

@Component({
  imports: [MonitorCard, SearchBar, Carousel],
  selector: 'app-monitors-page',
  styleUrl: './monitors-page.scss',
  templateUrl: './monitors-page.html',
})
export class MonitorsPage implements OnInit{
 readonly visibles = 3;

  monitors = signal<Monitor[]>([]);
  texto = signal('');
  inicio = signal(0);

  filtrados = computed(() =>
    this.monitors().filter(m =>
      m.name.toLowerCase().includes(this.texto().toLowerCase())
    )
  );

  visibleAhora = computed(() =>
    this.filtrados().slice(this.inicio(), this.inicio() + this.visibles)
  );

  constructor(private monitorsService: MonitorsService) {}

  ngOnInit() {
    this.cargarMonitores();
  }

  cargarMonitores() {
    this.monitorsService.listarMonitor().subscribe({
      next: lista => this.monitors.set(lista),
      error: e => console.error('Error al cargar los monitores', e),
    });
  }

  onBuscar(texto: string) {
    this.texto.set(texto);
    this.inicio.set(0);   // al buscar, volvemos al principio
  }

  onMover(posicion: number) {
    this.inicio.set(posicion);
  }

  onBorrar(monitor: Monitor) { console.log('Borrar', monitor); }
  onEditar(monitor: Monitor) { console.log('Editar', monitor); }
}
