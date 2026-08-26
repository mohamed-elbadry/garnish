import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonContent, IonLabel, IonInput, IonCheckbox, IonButton, ToastController } from "@ionic/angular/standalone";

@Component({
  selector: 'app-mobilenumber',
  templateUrl: './mobilenumber.component.html',
  styleUrls: ['./mobilenumber.component.scss'],
  imports: [IonContent, IonLabel, IonInput, IonCheckbox, IonButton , FormsModule],
})
export class MobilenumberComponent  implements OnInit {

   phone: string = '';
  agreeTerms: boolean = false;

  constructor(
    
    private router: Router,
    private toastController: ToastController
  ) { }

  ngOnInit() {}

   // 🔥 Reset كل مرة الصفحة تدخل
  ionViewWillEnter() {
    this.phone = '';
    this.agreeTerms = false;
  }

  // 🔥 زر إرسال الكود
  sendCode() {

    if (!this.phone || this.phone.trim().length === 0) {
      this.showToast('Enter the phone number');
      return;
    }

    // if (!this.agreeTerms) {
    //   this.showToast('يجب الموافقة على الشروط والأحكام');
    //   return;
    // }

    const phone = this.phone.trim();

   

    if (phone === '555555555') {
      this.router.navigate(['/verifycode']);
    }
    else if (phone === '123456789') {
      this.router.navigate(['/verifycode']);
    }
    else {
      this.showToast('رقم غير مسموح');
    }
  }
  // 🔔 Toast
  async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top',
      cssClass: 'custom-toast'
    });

    await toast.present();
  }
  // 👤 Guest mode
  goToTab1() {
    this.router.navigate(['/tabs/tab1']);
  }

}
