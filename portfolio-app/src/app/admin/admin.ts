import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent {

  // MODAL DURUM DEĞİŞKENLERİ
  isModalOpen: boolean = false;
  modalTitle: string = '';
  modalMessage: string = '';
  modalType: 'alert' | 'confirm' = 'alert'; 
  showDontShowAgainCheckbox: boolean = false; 
  dontShowAgainChecked: boolean = false; 
  private pendingDeleteIndex: number | null = null; 
  isEditMode: boolean = false;
  oldProjectTitle: string = '';

  // Formun HTML içindeki inputlara bağlanacağı nesne
  projectData: any = { 
    title: '', 
    shortDescription: '', 
    longDescription: '', 
    technologies: '' 
  };
  
  // Ekranda listelenen projelerin dizisi
  projectsList: any[] = [];

  // LocalStorage için benzersiz anahtar kelimemiz
  private storageKey = 'my_portfolio_projects';

  // 2. Varsayılan Staj Projeleri
  private defaultProjects = [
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
      longDescription: 'MIT App Inventor platformu üzerinden blok tabanlı kodlama ile bir mobil uygulama geliştirdim. Uygulama, telefonun kamerasını kullanarak anlık görüntü alıyor. Kullanıcı butona bastığında arka plandaki yapay zeka modeli görüntüyü analiz ediyor ve tespit edilen nesnenin adını ekranın altındaki etiket (label) alanına anlık olarak yazdırıyor.',
      technologies: 'MIT App Inventor, Mobile Programming, AI Integration',
      isDetailVisible: false
    }
  ];

  // 3. Yapıcı Metot (Component ilk açıldığında çalışır)
  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.defaultProjects));
    }
    this.refreshProjects();
  }

  // 4. Yardımcı Fonksiyonlar (Hafıza Yönetimi)
  getProjects() {
    const projects = localStorage.getItem(this.storageKey);
    return projects ? JSON.parse(projects) : [];
  }

  refreshProjects() {
    this.projectsList = this.getProjects();
  }

  clearForm() {
    this.projectData = { title: '', shortDescription: '', longDescription: '', technologies: '' };
    this.isEditMode = false;
    this.oldProjectTitle = '';
  }

  // 5. HTML Butonlarının Tetiklediği Fonksiyonlar (Aksiyonlar)

  onSave() {
    if (!this.projectData.title?.trim() || !this.projectData.shortDescription?.trim()) {
      this.openModal('Eksik Bilgi', 'Lütfen zorunlu alanları (Başlık ve Kısa Açıklama) doldurunuz!', 'alert');
      return;
    }
    
    // Eğer düzenleme modundaysak güncelleyen, değilse yeni ekleyen fonksiyonu çağırıyoruz
    if (this.isEditMode) {
      this.updateProjectByTitle(this.oldProjectTitle, this.projectData);
    } else {
      this.addProject(this.projectData);
    }

    this.refreshProjects(); 
    this.clearForm();       
  }

  onEdit(project: any) {
    this.isEditMode = true;
    this.oldProjectTitle = project.title; 
    this.projectData = { ...project }; 
  }

  onDeleteRequest(index: number) {
    const skipConfirm = localStorage.getItem('skip_delete_confirm') === 'true';

    if (skipConfirm) {
      this.executeDelete(index);
    } else {
      this.pendingDeleteIndex = index;
      this.dontShowAgainChecked = false; 
      this.openModal('Projeyi Sil', 'Bu projeyi silmek istediğinize emin misiniz?', 'confirm', true);
    }
  }

  // EKSİK OLAN VE HATAYA SEBEP OLAN MODAL FONKSİYONLARI

  openModal(title: string, message: string, type: 'alert' | 'confirm', showCheckbox: boolean = false) {
    this.modalTitle = title;
    this.modalMessage = message;
    this.modalType = type;
    this.showDontShowAgainCheckbox = showCheckbox;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.pendingDeleteIndex = null;
  }

  onModalConfirm() {
    if (this.modalType === 'confirm' && this.pendingDeleteIndex !== null) {
      if (this.dontShowAgainChecked) {
        localStorage.setItem('skip_delete_confirm', 'true');
      }
      this.executeDelete(this.pendingDeleteIndex);
    } else {
      this.isModalOpen = false;
    }
  }

  executeDelete(index: number) {
    this.projectsList.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(this.projectsList));
    this.isModalOpen = false;
    this.openModal('Başarılı', 'Proje başarıyla silindi!', 'alert');
  }

  // 6. Veritabanı (LocalStorage) Operasyonları
  
  addProject(newProject: any) {
    const currentProjects = this.getProjects();
    currentProjects.push(newProject);
    localStorage.setItem(this.storageKey, JSON.stringify(currentProjects));
  }

  deleteProjectByTitle(projectTitle: string) {
    const currentProjects = this.getProjects();
    const index = currentProjects.findIndex((p: any) => p.title === projectTitle);
    if (index !== -1) {
      currentProjects.splice(index, 1);
      localStorage.setItem(this.storageKey, JSON.stringify(currentProjects));
    }
  }

  updateProjectByTitle(oldTitle: string, updatedProject: any) {
    const currentProjects = this.getProjects();
    const index = currentProjects.findIndex((p: any) => p.title === oldTitle);
    if (index !== -1) {
      currentProjects[index] = updatedProject;
      localStorage.setItem(this.storageKey, JSON.stringify(currentProjects));
    }
  }
}