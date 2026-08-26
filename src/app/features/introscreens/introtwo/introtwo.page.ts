import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { HeaderintroComponent } from "src/app/shared/headerintro/headerintro.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-introtwo',
  templateUrl: './introtwo.page.html',
  styleUrls: ['./introtwo.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderintroComponent]
})
export class IntrotwoPage implements OnInit {

  constructor(
    private router: Router
  ) {}

  ngOnInit() {
  }

   goToNext() {
    this.router.navigate(['/introthree']);
  }

 skip() {
  this.router.navigate(['/login/mobilenumber']);
}

}
