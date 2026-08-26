import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonContent, IonIcon } from "@ionic/angular/standalone";

@Component({
  selector: 'app-splash',
  templateUrl: './splash.component.html',
  styleUrls: ['./splash.component.scss'],
  imports: [IonHeader, IonContent],
})
export class SplashComponent  implements OnInit,AfterViewInit {

 constructor(private router: Router) {}

  ngOnInit() {}

 @ViewChild('splashVideo')
  splashVideo!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const video = this.splashVideo.nativeElement;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    video.play().catch(error => {
      console.log('Video autoplay failed:', error);
    });
  }
  selectedLanguage: 'en' | 'ar' = 'en';

changeLanguage(language: 'en' | 'ar') {
  this.selectedLanguage = language;
}

goToNext() {
  this.router.navigate(['/introscreens/introone']);
}

}
