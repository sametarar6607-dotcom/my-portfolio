import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
  imports:[RouterModule]
})
export class HeroComponent {
  // Sayfada dinamik olarak göstereceğimiz metin türündeki (string) değişkenler:
  
  // Sitede görünecek adın ve soyadın
  developerName: string = ' Samet Arar';
  
  // Unvanın (Gelecekteki iş başvuruların ve stajın için şık bir tanım)
  developerTitle: string = 'Yazılım Geliştirme Öğrencisi';
  
  // Seni yansıtan kısa bir ön yazı
  welcomeMessage: string = 'Angular ve .NET Core teknolojileriyle dinamik, modern ve kullanıcı dostu web uygulamaları geliştiriyorum.';
}