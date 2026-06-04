import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// 1. Router özelliklerini kullanabilmek için RouterModule'ü içeri aktarıyoruz
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-navbar',
  standalone: true,
  // 2. imports dizisinin içine RouterModule'ü ekliyoruz (Hatanın çözümü burası)
  imports: [CommonModule, RouterModule], 
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  // Navbar kodların burada kalacak
}