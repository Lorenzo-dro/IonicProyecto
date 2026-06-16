import { Component, OnInit } from '@angular/core';
import {IonFab, IonFabButton, IonFabList, IonIcon} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {add, logoFacebook, logoTwitter} from "ionicons/icons";

@Component({
  selector: 'app-fab',
  templateUrl: './fab.component.html',
  styleUrls: ['./fab.component.scss'],
  imports: [
    IonFab,
    IonFabButton,
    IonIcon,
    IonFabList
  ]
})
export class FabComponent  implements OnInit {

  constructor() {
    addIcons({add, logoTwitter, logoFacebook})
  }

  ngOnInit() {}

  openLink(url: string) {
    window.open(url, "_blank");
  }
}
