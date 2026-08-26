import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { HeaderComponent } from "src/app/shared/header/header.component";
import { Router } from '@angular/router';
import { HeaderintroComponent } from "src/app/shared/headerintro/headerintro.component";

@Component({
  selector: 'app-introone',
  templateUrl: './introone.page.html',
  styleUrls: ['./introone.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, HeaderintroComponent]
})
export class IntroonePage implements OnInit {

  constructor(
    private router: Router
  ) {}

  ngOnInit() {
  }


  goToNext() {
  this.router.navigate(['/introtwo']);
}

  skip() {
    this.router.navigate(['/login/mobilenumber']);
  }

}
