import { Component, computed, input, OnInit, output, signal } from '@angular/core';
import { Monitor } from '../models/monitor';

@Component({
  selector: 'app-monitor-form',
  templateUrl: './monitor-form.html',
  styleUrl: './monitor-form.scss',
})
export class MonitorForm implements OnInit {
  monitor = input<Monitor>();          // solo si se edita

  aceptar = output<Monitor>();
  cancelar = output<void>();

  name = signal('');
  email = signal('');
  phone = signal('');

  valido = computed(() =>
    this.name().trim() !== '' &&
    this.email().includes('@') &&
    this.phone().trim() !== ''
  );

  ngOnInit() {
    const m = this.monitor();
    if (m) {
      this.name.set(m.name);
      this.email.set(m.email);
      this.phone.set(m.phone);
    }
  }

  onAceptar() {
    this.aceptar.emit({
      ...this.monitor(),                       // conserva id y photo si se edita
      name: this.name().trim(),
      email: this.email().trim(),
      phone: this.phone().trim(),
      photo: this.monitor()?.photo ?? '',
    });
  }
}