import { NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonButtons, IonButton, IonTitle } from "@ionic/angular/standalone";

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [IonHeader, IonToolbar, IonButtons, IonButton, IonTitle ],
})
export class HeaderComponent  implements OnInit {

   @Input() title: string = '';

  constructor() { }

  ngOnInit() {}


   selectedLanguage: 'en' | 'ar' = 'en';

changeLanguage(language: 'en' | 'ar') {
  this.selectedLanguage = language;
}

}
