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
      title:'Lise Eğitimi',
      school: 'Hüsniye Özdilek MTAL',
      years: '2022 - 2026',
      department: 'Yazılım Geliştirme',
      area:'Bilişim Teknolojileri',

    },
    {
  title:'Önlisans Eğitimi',
      school: 'Antalya Bilim Üniversitesi',
      years: '2026 - Devam Ediyor',
      department: 'Bilgisayar Programcılığı',
      area:'Bilgisayar Teknolojileri Bölümü',

    }
  ];

  // Staj ve iş deneyimlerin
experienceList = [
  {
    title: 'Deneyim',
    company: 'Veboni Erp',
    role: 'Web Geliştirici Stajyeri',
    period: 'Mart 2026 - Haziran 2026', // 🌟 Bugün bittiği için net tarihi çaktık
    description: 'Staj programı kapsamında, e-ticaret platformları için dinamik bir stok yönetim paneli projesinde görev aldım. Projenin arayüz geliştirme ve API entegrasyon süreçlerini deneyimledim.' 
  }
];


communicationList = [
  {
    title: 'İletişim',
    phoneNo: '0 (545) 971 40 27',
    E_Mail: 'sametarar6607@gmail.com', // 🌟 Bugün bittiği için net tarihi çaktık
  }
];

//başlangıçta giriş sekmesi aktif olacak.
activeTab: string = 'giris';
}