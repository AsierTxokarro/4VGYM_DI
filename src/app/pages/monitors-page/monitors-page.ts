import { Component, computed, OnInit, signal } from '@angular/core';
import { MonitorCard } from '../../monitor-card/monitor-card';
import { SearchBar } from '../../search-bar/search-bar';
import { Carousel } from '../../carousel/carousel';
import { Monitor } from '../../models/monitor';
import { MonitorsService } from '../../services/monitors-service';
import { ActivitiesService } from '../../services/activities-service';
import { Modal } from '../../modal/modal';
import { MonitorForm } from '../../monitor-form/monitor-form';
import { ConfirmDialog } from '../../confirm-dialog/confirm-dialog';

@Component({
  imports: [MonitorCard, SearchBar, Carousel, Modal, MonitorForm, ConfirmDialog],
  selector: 'app-monitors-page',
  styleUrl: './monitors-page.scss',
  templateUrl: './monitors-page.html',
})
export class MonitorsPage implements OnInit{

  formAbierto = signal(false);
  editando = signal<Monitor | null>(null);
  porBorrar = signal<Monitor | null>(null);
  aviso = signal(false);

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
 

  constructor(
    private monitorsService: MonitorsService,
    private activitiesService: ActivitiesService
  ) 
  {}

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

  
onAnadir() {
  this.editando.set(null);
  this.formAbierto.set(true);
}

onEditar(monitor: Monitor) {
  this.editando.set(monitor);
  this.formAbierto.set(true);
}

cerrarForm() {
  this.formAbierto.set(false);
  this.editando.set(null);
}

guardar(monitor: Monitor) {
  const peticion = monitor.id
    ? this.monitorsService.editarMonitor(monitor.id, monitor)
    : this.monitorsService.anadirMonitor(monitor);

  peticion.subscribe({
    next: () => { this.cerrarForm(); this.cargarMonitores(); },
    error: e => console.error('Error al guardar el monitor', e),
  });
}

onBorrar(monitor: Monitor) {
  // Regla: no se puede borrar un monitor con actividades asignadas
  this.activitiesService.listarActividades().subscribe({
    next: actividades => {
      const asignado = actividades.some(a => a.monitors.some(m => m.id === monitor.id));
      if (asignado) {
        this.aviso.set(true);
      } else {
        this.porBorrar.set(monitor);   // pide confirmación
      }
    },
    error: e => console.error('Error al comprobar las actividades', e),
  });
}

confirmarBorrado() {
  const m = this.porBorrar();
  if (!m?.id) return;

  this.monitorsService.borrarMonitor(m.id).subscribe({
    next: () => {
      this.porBorrar.set(null);
      this.inicio.set(0);
      this.cargarMonitores();
    },
    error: e => console.error('Error al borrar el monitor', e),
  });
}
}
