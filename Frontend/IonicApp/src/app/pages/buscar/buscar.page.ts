import {Component, inject, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBackButton,
  IonButtons, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonChip, IonCol,
  IonContent, IonGrid,
  IonHeader, IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonLabel, IonList, IonRow,
  IonSearchbar,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {DataServiceService} from "../../services/data-service.service";
import {FiltroPipe} from "../../pipes/filtro.pipe";
import {RouterLink} from "@angular/router";
import {HeaderPage} from "../../components/header/header.page";
import {TvShow} from "../../common/myApi";
import {InfiniteScrollCustomEvent} from "@ionic/angular";

@Component({
  selector: 'app-buscar',
  templateUrl: './buscar.page.html',
  styleUrls: ['./buscar.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonBackButton, IonSearchbar, IonList, IonItem, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonGrid, IonImg, IonRow, FiltroPipe, RouterLink, IonChip, IonLabel, HeaderPage, IonInfiniteScroll, IonInfiniteScrollContent]
})
export class BuscarPage implements OnInit {
  private readonly seriesService: DataServiceService = inject(DataServiceService);

  @ViewChild(IonInfiniteScroll, {static: true}) infinite!: IonInfiniteScroll;

  textoBuscar = '';
  series: TvShow[] = [];
  seriesVisibles: TvShow[] = [];
  private itemsCount: number = 0;
  private readonly initialLoad: number = 5;
  private readonly itemsLoaded: number = 3;


  constructor() { }

  ngOnInit() {
    this.loadBuscarSeries();
  }

  private loadBuscarSeries() {
    this.seriesService.getSeries().subscribe({
      next: value => {
        this.series = value.data;
        this.seriesVisibles = this.series.slice(0, this.initialLoad);
        this.itemsCount = this.initialLoad;
      },
      complete: () => {
        console.log('Series Loaded');
      },
      error: err => {
        console.error(err);
      }
    })
  }

  buscar(event: any) {
    this.textoBuscar = event.detail.value.toLowerCase().trim();

    if (this.textoBuscar === '') {
      this.seriesVisibles = this.series.slice(0, this.initialLoad);
      this.itemsCount = this.initialLoad;
      return;
    }

    this.seriesVisibles = this.series.filter(serie =>
      serie.title.toLowerCase().includes(this.textoBuscar) ||
      serie.plot.toLowerCase().includes(this.textoBuscar));

    this.infinite.disabled = true;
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
