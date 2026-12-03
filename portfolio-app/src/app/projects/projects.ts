import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../services/project.service';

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
  allProjects: any[] = [];       // Fabrikadan gelen tüm projeler (Değişmeyecek)
  filteredProjects: any[] = [];  // Ekranda kullanıcının gördüğü liste (Dinamik)
  selectedTech: string | null = null; // Şu an hangi teknoloji seçili?
  private storageKey = 'my_portfolio_projects';

  @HostListener('window:storage', ['$event'])
  onStorageChange(event: StorageEvent) {
    if (event.key === this.storageKey) {
      this.loadProjects();
    }
  }
constructor(private projectService: ProjectService) { }

ngOnInit(): void {
  const rawProjects = this.projectService.getProjects();

  // 🌟 (project: any) yazarak tipini açıkça belirttik
  this.allProjects = rawProjects.map((project: any) => ({
    ...project,
    technologies: typeof project.technologies === 'string'
      ? project.technologies.toUpperCase()
      : project.technologies
  }));

  this.filteredProjects = [...this.allProjects];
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

  // Karttaki butona tıklandığında uzun açıklamayı açıp kapatan fonksiyon
toggleDetail(project: any): void {
  project.isDetailVisible = !project.isDetailVisible;
}
 
  //-----------Filtreleme--------

  // Teknolojilere tıklandığında çalışacak fonksiyon
  filterByTech(techName: string): void {
    this.selectedTech = techName;
    
    // filter() fonksiyonu ile arama yapıyoruz
    this.filteredProjects = this.allProjects.filter(project => 
      // Koddaki string metnin içinde tıklanan teknoloji var mı diye bakıyoruz
      project.technologies.includes(techName)
    );
  }

  // Filtreyi sıfırlayıp tüm projeleri geri getiren fonksiyon
  clearFilter(): void {
    this.selectedTech = null;
    this.filteredProjects = [...this.allProjects]; // Ekrandaki listeyi orijinal haline döndür
  }
}
