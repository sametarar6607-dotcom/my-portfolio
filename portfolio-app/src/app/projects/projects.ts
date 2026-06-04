import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class ProjectsComponent implements OnInit {
  showDeleteModal: boolean = false;
  projectToDeleteId: number | null = null; // Hangi projeyi sileceğimizi hafızada tutmak için
  myProjects: any[] = [];
  private storageKey = 'my_portfolio_projects';

  @HostListener('window:storage', ['$event'])
  onStorageChange(event: StorageEvent) {
    if (event.key === this.storageKey) {
      this.loadProjects();
    }
  }

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    const storedData = localStorage.getItem(this.storageKey);
    
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      
      // 🌟 SİHİRLİ DOKUNUŞ: Her projenin teknolojiler metnini tek tek kontrol edip diziye çeviriyoruz
      this.myProjects = parsedData.map((project: any) => {
        // Eğer technologies zaten bir diziyse (eski veriler gibi) aynen bırak
        if (Array.isArray(project.technologies)) {
          return project;
        }
        // Eğer düz metinse (admin panelinden virgüllü gelenler gibi) virgüle göre parçala
        if (typeof project.technologies === 'string') {
          return {
            ...project,
            // .split(',') virgüllerden keser, .map(t => t.trim()) ise kelimelerin başındaki/sonundaki boşlukları siler
            technologies: project.technologies.split(',').map((t: string) => t.trim())
          };
        }
        return project;
      });

    } else {
      this.myProjects = [];
    }
  }

  // Gelen teknoloji ismine göre CSS class adı döndüren fonksiyon
getTechClass(tech: string): string {
  if (!tech) return 'tag-default';
  
  const t = tech.toLowerCase().trim();

  // Web / Frontend Teknolojileri (Mavi)
  if (t.includes('angular') || t.includes('typescript') || t.includes('javascript') || t.includes('css') || t.includes('html')) {
    return 'tag-frontend';
  }
  
  // Backend Teknolojileri (.NET Core - Mor)
  if (t.includes('.net') || t.includes('c#') || t.includes('sql') || t.includes('mvc')) {
    return 'tag-backend';
  }
  
  // Görüntü İşleme / Yapay Zeka (Python, OpenCV - Yeşil)
  if (t.includes('python') || t.includes('opencv') || t.includes('ai')) {
    return 'tag-ai';
  }
  
  // Donanım / IoT / Mikrodenetleyici (Microbit, NodeMCU - Turuncu)
  if (t.includes('microbit') || t.includes('nodemcu') || t.includes('firebase') || t.includes('iot')) {
    return 'tag-hardware';
  }

  // Eğer yukarıdakilerden hiçbirine uymazsa varsayılan renk (Gri)
  return 'tag-default';
}

  toggleProjectDetails(project: any) {
    project.isDetailVisible = !project.isDetailVisible;
  }

}