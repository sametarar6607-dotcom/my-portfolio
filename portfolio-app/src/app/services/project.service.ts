import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private storageKey = 'my_portfolio_projects';

  public defaultProjects = [
    {
      title: 'E-Ticaret Stok Yönetimi',
      shortDescription: 'Staj projem için hazırladığım, ürün stoklarını takip eden yönetim paneli.',
      longDescription: 'Bu projeyi web sitemizin stok yönetim panelinde kullanılmak üzere geliştirdim. Stok ve miktar güncellenebiliyor. Yeni ürün eklenip, mevcut ürünler silinebiliyor. Kodun bazı karmaşık yerlerinde ve optimizasyon kısımlarında yapay zekadan destek alarak mantığı çözdüm.',
      technologies: 'Angular, .NET Core, TypeScript, CSS',
      isDetailVisible: false
    },
    {
      title: 'MIT App Inventor ile Yapay Zeka Tabanlı Nesne Tanıma',
      shortDescription: 'Mobil kamera görüntüsünü işleyerek ekrandaki nesnelerin ne olduğunu bulan Android uygulaması.',
      longDescription: 'MIT App Inventor platformu üzerinden blok tabanlı kodlama ile bir mobil uygulama geliştirdim. Uygulama, telefonun kamerasını kullanarak anlık görüntü alıyor. Kullanıcı butona bastığında arka plandaki yapay zeka modeli görüntüyü analiz ediyor ve tespit edilen nesnenin adını ekranın altındaki etiket alanına anlık olarak yazdırıyor.',
      technologies: 'MIT App Inventor, Mobile Programming, AI Integration',
      isDetailVisible: false
    },
     {
      title: 'Nem Ölçer',
      shortDescription: 'toprağın nemini ve sıcaklığını ölçen devre',
      longDescription: 'microbit ile yaptığım basit devre ile mit app inventor üzerinden yaptığım uygulamada nem ve sıcaklık verilerini ölçmeye çalıştığım proje',
      technologies: 'MIT App Inventor, MICROBIT',
      isDetailVisible: false
    }
  ];

  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.defaultProjects));
    }
  }

  getProjects() {
    const projects = localStorage.getItem(this.storageKey);
    return projects ? JSON.parse(projects) : [];
  }

  addProject(newProject: any) {
    const currentProjects = this.getProjects();
    currentProjects.push(newProject);
    localStorage.setItem(this.storageKey, JSON.stringify(currentProjects));
  }

  // --- GÜNCELLENDİ: İsme Göre Silme ---
  // Gönderilen proje başlığı ile eşleşmeyen tüm projeleri filtreleyip hafızaya yazar
  deleteProject(projectTitle: string) {
    const currentProjects = this.getProjects();
    // findIndex ile başlığı eşleşen projenin sırasını buluyoruz
    const index = currentProjects.findIndex((p: any) => p.title === projectTitle);
    
    if (index !== -1) {
      currentProjects.splice(index, 1); // Eşleşen projeyi listeden çıkar
      localStorage.setItem(this.storageKey, JSON.stringify(currentProjects)); // Hafızayı kaydet
    }
  }

  // --- GÜNCELLENDİ: İsme Göre Güncelleme ---
  // Eski başlığı bulur ve yeni verileri o projenin üzerine yazar
  updateProject(oldTitle: string, updatedProject: any) {
    const currentProjects = this.getProjects();
    const index = currentProjects.findIndex((p: any) => p.title === oldTitle);
    
    if (index !== -1) {
      currentProjects[index] = updatedProject;
      localStorage.setItem(this.storageKey, JSON.stringify(currentProjects));
    }
  }
}