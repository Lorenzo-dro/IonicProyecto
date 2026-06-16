import {Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonCard,
  IonCardHeader,
  IonCardSubtitle, IonCardTitle, IonChip, IonCol,
  IonContent, IonGrid,
  IonHeader, IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonLabel, IonRow,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FabComponent} from "../fab/fab.component";
import {FabBuscarComponent} from "../fab-buscar/fab-buscar.component";
import {Categories, TvShow} from "../../common/myApi";
import {DataServiceService} from "../../services/data-service.service";
import {ActivatedRoute, RouterLink} from "@angular/router";
import {HeaderPage} from "../../components/header/header.page";
import {InfiniteScrollCustomEvent} from "@ionic/angular";

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
  styleUrls: ['./categorias.page.scss'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FabComponent, FabBuscarComponent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonGrid, IonImg, IonRow, IonAvatar, IonLabel, RouterLink, IonChip, HeaderPage, IonInfiniteScroll, IonInfiniteScrollContent]
})
export class CategoriasPage implements OnInit {
  private readonly seriesService: DataServiceService = inject(DataServiceService);
  private readonly route: ActivatedRoute = inject(ActivatedRoute);

  @ViewChild(IonInfiniteScroll, {static: true}) infinite!: IonInfiniteScroll;

  categorias: Categories[] = [];
  seriesFiltradas: TvShow[] = [];
  categoryName: string = '';
  seriesVisibles: TvShow[] = [];
  private itemsCount: number = 0;
  private readonly initialLoad: number = 5;
  private readonly itemsLoaded: number = 3;

  constructor() { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.categoryName = params['name'];
      if (this.categoryName) {
        this.loadSeriesByCategoria();
      } else {
        this.loadAllSeries();
      }
    })
    this.loadCategorias();
  }

  private loadCategorias() {
    this.seriesService.getCategorias().subscribe(
      {
        next: value => {
          this.categorias = value.data;
        },
        error: err => console.error(err),
        complete: () => console.log('Series loaded successfully')
      }
    )
  }

  private loadSeriesByCategoria() {
    this.seriesService.getSeriesByCategoria(this.categoryName).subscribe(
      {
        next: value => {
          this.seriesFiltradas = value.data;
          this.seriesVisibles = this.seriesFiltradas.slice(0, this.initialLoad);
          this.itemsCount = this.initialLoad;
          console.log(this.seriesFiltradas);
        },
        error: err => console.error(err),
        complete: () => console.log('Series loaded successfully')
      }
    )
  }

  loadData(event: InfiniteScrollCustomEvent){
    setTimeout(() => {
      const nextItems = this.seriesFiltradas.slice(this.itemsCount, this.itemsCount + this.itemsLoaded);

      this.seriesVisibles.push(...nextItems);

      this.itemsCount += nextItems.length;

      event.target.complete();

      if (this.itemsCount >= this.seriesFiltradas.length) {
        event.target.disabled = true;
      }
    }, 500);
  }

  private loadAllSeries() {
    this.seriesService.getSeries().subscribe({
      next: value => {
        this.seriesFiltradas = value.data;
        this.seriesVisibles = this.seriesFiltradas.slice(0, this.initialLoad);
        this.itemsCount = this.initialLoad;
      },
      error: err => {
        console.error(err)
      },
      complete: () => {
        console.log('All shows loaded successfully')
      }
    })
  }
}
