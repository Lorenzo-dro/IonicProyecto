import {Component, inject, OnInit} from '@angular/core';
import {
  IonAvatar,
  IonContent,
  IonImg,
  IonItem, IonLabel, IonList,
  IonMenu,
  IonMenuToggle,
  IonRow
} from "@ionic/angular/standalone";
import {DataServiceService} from "../../services/data-service.service";
import {Categories, TvShow} from "../../common/myApi";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [
    IonMenu,
    IonContent,
    IonRow,
    IonMenuToggle,
    IonItem,
    IonImg,
    IonLabel,
    IonList,
    RouterLink,
    IonAvatar
  ]
})
export class MenuComponent  implements OnInit {
  private readonly seriesService: DataServiceService = inject(DataServiceService);
  categorias: Categories[] = [];

  constructor() { }

  ngOnInit() {
    this.loadCategorias();
  }

  private loadCategorias() {
    this.seriesService.getCategorias().subscribe(
      {
        next: value => {
          console.log(this.categorias);
          this.categorias = value.data;
        },
      error: err => console.error(err),
      complete: () => console.log('Categorias loaded successfully')
      }
    )
  }
}
