import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar';
import { HeroComponent } from "./hero/hero";
import { ProjectsComponent } from "./projects/projects"; // app-navbar etiketini tanıtmak için şart

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavbarComponent,
    HeroComponent,
    ProjectsComponent
],
  templateUrl: './app.html',
  styleUrl: './app.css'
  
})
export class App {
  protected readonly title = signal('portfolio-app');
}
