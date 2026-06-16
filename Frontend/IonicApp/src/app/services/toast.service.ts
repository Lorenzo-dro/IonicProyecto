import {inject, Injectable} from '@angular/core';
import {ToastController} from "@ionic/angular/standalone";

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  toastCtrl: ToastController = inject(ToastController);

  constructor() { }

  async mostrarToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 1500,
      position: "bottom",
      color
    });
    await toast.present();
  }
}
