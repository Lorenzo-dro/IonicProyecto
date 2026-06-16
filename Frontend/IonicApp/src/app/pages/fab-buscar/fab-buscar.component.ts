import { Component, OnInit } from '@angular/core';
import {IonFab, IonFabButton, IonFabList, IonIcon} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {add, logoFacebook, logoTwitter, search} from "ionicons/icons";
import {RouterLink} from "@angular/router";

@Component({
    selector: 'app-fab-buscar',
    templateUrl: './fab-buscar.component.html',
    styleUrls: ['./fab-buscar.component.scss'],
  imports: [
    IonFab,
    IonFabButton,
    IonFabList,
    IonIcon,
    RouterLink
  ]
})
export class FabBuscarComponent  implements OnInit {

  constructor() {
    addIcons({search})
  }

  ngOnInit() {}

}
