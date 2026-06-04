import { Routes } from '@angular/router';
import { HeroComponent } from './hero/hero'; 
import { AboutComponent } from './about/about';
import { ProjectsComponent } from './projects/projects';
import { AdminComponent } from './admin/admin'; 

export const routes: Routes = [
  // ÇÖZÜM BURASI: path: '' demek, siteye ilk girildiğinde (yani boşken) demek.
  // Kullanıcı hiçbir linke tıklamasa bile ekrana direkt HeroComponent yüklenecek.
  { path: '', component: HeroComponent }, 
  
  { path: 'hakkimda', component: AboutComponent },
  { path: 'projeler', component: ProjectsComponent },
  
  // GİZLİ ADRESİN
  { path: 'samet-panel-99', component: AdminComponent }
];