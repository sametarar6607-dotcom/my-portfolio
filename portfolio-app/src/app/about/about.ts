import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Liste döngüleri (*ngFor) kullanabilmek için ekledik
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class AboutComponent {
  // Girişteki samimi tanıtım yazın
  aboutText: string = 'Merhaba! Ben tam donanımlı bir Full-Stack Developer olma yolunda ilerleyen bir lise yazılım geliştirme öğrencisiyim. Web teknolojilerine olan merakımla başlayan bu yolculukta, özellikle Angular ve .NET Core mimarileri üzerinde projeler geliştirerek kendimi geliştiriyorum. Teknolojik yenilikleri takip etmeyi, karmaşık problemleri kodla çözmeyi ve öğrendiklerimi somut projelere dönüştürmeyi seviyorum.';

  // Eğitim hayatın (Dizi olarak tutuyoruz ki HTML'de döngüyle basalım)
  educationList = [
    {
      title:'Eğitim',
      school: 'Hüsniye Özdilek MTAL',
      years: '2022 - 2026',
      department: 'Yazılım Geliştirme',
      
    }
  ];

  // Staj ve iş deneyimlerin
  experienceList = [
    {
      title:'Deneyim',
      company: 'Veboni Erp',
      role: 'Web Geliştirici Stajyeri',
      period: 'Mart 2026 - Devam Ediyor',
      description: 'Kurumsal e-ticaret sistemlerinin yönetim panelleri üzerinde çalıştım. Web sitesi için sıfırdan dinamik bir stok yönetim modülü geliştirerek ürün ekleme, silme ve anlık miktar güncelleme işlemlerinin backend ve frontend entegrasyonlarını tamamladım.'
    }
  ];
//başlangıçta giriş sekmesi aktif olacak.
activeTab: string = 'giris';
}