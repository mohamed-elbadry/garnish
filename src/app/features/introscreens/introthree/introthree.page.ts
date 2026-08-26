import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { HeaderintroComponent } from "src/app/shared/headerintro/headerintro.component";

@Component({
  selector: 'app-introthree',
  templateUrl: './introthree.page.html',
  styleUrls: ['./introthree.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderintroComponent]
})
export class IntrothreePage implements OnInit {

 constructor(
    private router: Router
  ) {}

  ngOnInit() {
  }

   goToNext() {
    this.router.navigate(['/introscreens/introthree']);
  }

  skip() {
    this.router.navigate(['/login/mobilenumber']);
  }

}
