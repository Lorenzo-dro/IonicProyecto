import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonBackButton, IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon, IonImg, IonMenuToggle,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {addIcons} from "ionicons";
import {power} from "ionicons/icons";
import {MenuComponent} from "../menu/menu.component";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-header',
  templateUrl: './header.page.html',
  styleUrls: ['./header.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonAvatar, IonIcon, IonBackButton, IonButton, MenuComponent, IonMenuToggle, IonImg, RouterLink]
})
export class HeaderPage implements OnInit {

  constructor() {
    addIcons({power});
  }

  ngOnInit() {
  }

}
