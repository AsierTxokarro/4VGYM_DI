import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { ActivitiesPage } from './pages/activities-page/activities-page';
import { MonitorsPage } from './pages/monitors-page/monitors-page';

@Component({
  imports: [RouterOutlet, Header, Footer, ActivitiesPage, MonitorsPage],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('4VGYM');
}
