import { Component, input, output } from '@angular/core';
import { Modal } from '../modal/modal';

@Component({
  imports: [Modal],
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.html',
  styleUrl: './confirm-dialog.scss',
})
export class ConfirmDialog {
  mensaje = input.required<string>();
  mostrarCancelar = input(true);

  aceptar = output<void>();
  cancelar = output<void>();
}