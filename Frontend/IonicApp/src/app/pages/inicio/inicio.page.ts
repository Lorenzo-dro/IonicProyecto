import {Component, inject, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonAvatar,
    IonBackButton, IonButton, IonButtons,
    IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonChip,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonLabel, IonMenuToggle,
    IonRow, IonText,
    IonTitle,
    IonToolbar
} from '@ionic/angular/standalone';
import {DataServiceService} from "../../services/data-service.service";
import {TvShow} from "../../common/myApi";
import {HeaderPage} from "../../components/header/header.page";
import {FabComponent} from "../fab/fab.component";
import {FabBuscarComponent} from "../fab-buscar/fab-buscar.component";
import {RouterLink} from "@angular/router";
import {MenuComponent} from "../../components/menu/menu.component";
import {InfiniteScrollCustomEvent} from "@ionic/angular";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
    imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderPage, IonCard, IonGrid, IonRow, IonCol, IonImg, IonCardHeader, IonCardTitle, IonCardContent, IonText, IonCardSubtitle, FabComponent, FabBuscarComponent, RouterLink, IonChip, IonLabel, IonBackButton, IonButton, IonButtons, IonMenuToggle, MenuComponent, IonInfiniteScroll, IonInfiniteScrollContent, IonAvatar]
})
export class InicioPage implements OnInit {
  private readonly seriesService: DataServiceService = inject(DataServiceService);

  @ViewChild(IonInfiniteScroll, {static: true}) infinite!: IonInfiniteScroll;

  series: TvShow[] = [];
  seriesVisibles: TvShow[] = [];
  private itemsCount: number = 0;
  private readonly initialLoad: number = 5;
  private readonly itemsLoaded: number = 3;

  constructor() { }

  ngOnInit() {
    this.loadSeries();
  }

  private loadSeries() {
    this.seriesService.getSeries().subscribe(
      {
        next: value => {
          this.series = value.data;
          this.seriesVisibles = this.series.slice(0, this.initialLoad);
          this.itemsCount = this.initialLoad;
        },
        error: err => console.error(err),
        complete: () => console.log('Series loaded successfully')
      }
    )
  }

  loadData(event: InfiniteScrollCustomEvent){
    setTimeout(() => {
      const nextItems = this.series.slice(this.itemsCount, this.itemsCount + this.itemsLoaded);

      this.seriesVisibles.push(...nextItems);

      this.itemsCount += nextItems.length;

      event.target.complete();

      if (this.itemsCount >= this.series.length) {
        event.target.disabled = true;
      }
    }, 500);
  }
}
