import { Component, Input, OnInit } from '@angular/core';
import { IonToolbar, IonButtons, IonButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-headerintro',
  templateUrl: './headerintro.component.html',
  styleUrls: ['./headerintro.component.scss'],
  imports: [IonToolbar, IonButtons, IonButton],
})
export class HeaderintroComponent  implements OnInit {
 @Input() title: string = '';

  constructor() { }

  ngOnInit() {}


   selectedLanguage: 'en' | 'ar' = 'en';

changeLanguage(language: 'en' | 'ar') {
  this.selectedLanguage = language;
}

}
