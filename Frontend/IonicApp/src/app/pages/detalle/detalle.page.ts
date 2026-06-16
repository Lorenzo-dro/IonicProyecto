import {Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonBadge, IonButton, IonButtons,
  IonCard, IonCardContent,
  IonCardHeader, IonCardSubtitle,
  IonCardTitle, IonChip,
  IonContent,
  IonHeader, IonIcon, IonImg, IonInput, IonItem, IonLabel, IonList, IonModal, IonNote, IonRange, IonText,
  IonTitle,
  IonToolbar, ToastController
} from '@ionic/angular/standalone';
import {DataServiceService} from "../../services/data-service.service";
import {TvShow} from "../../common/myApi";
import {FabComponent} from "../fab/fab.component";
import {ActivatedRoute} from "@angular/router";
import {HeaderPage} from "../../components/header/header.page";
import {ToastService} from "../../services/toast.service";
import {addIcons} from "ionicons";
import {closeOutline} from "ionicons/icons";

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FabComponent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonChip, IonLabel, IonCardContent, IonList, IonItem, IonBadge, IonNote, IonText, IonImg, HeaderPage, IonModal, IonButtons, IonButton, IonInput, IonRange, IonIcon]
})
export class DetallePage implements OnInit {
  private readonly seriesService: DataServiceService = inject(DataServiceService);
  private readonly route: ActivatedRoute = inject(ActivatedRoute);
  private toastService: ToastService = inject(ToastService);

  @ViewChild('modalPuntuar', {static: false}) modalPuntuar!: IonModal;

  series: TvShow | undefined;
  idSerie = '';
  puntuacionMedia = 0;
  correo = "";
  puntuacion = 5;

  constructor() {
    addIcons({closeOutline})
  }
  ngOnInit() {
    this.route.params.subscribe(params => {
      this.idSerie = params['id'];
      this.loadSerie();
    })
  }

  private loadSerie() {
    this.seriesService.getOneSerie(this.idSerie).subscribe(
      {
        next: value => {
          this.series = value.data;
          //this.calcularPuntMed();
        },
        error: err => console.error(err),
        complete: () => console.log('Series loaded successfully')
      }
    )
  }

  abrirModal(){
    this.modalPuntuar.present();
  }

  cerrarModal(){
    this.modalPuntuar.dismiss();
  }

  enviarPuntuacion(event: Event) {
    event.preventDefault();

    if (!this.correo.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)) {
      this.toastService.mostrarToast('Correo no válido', 'danger');
      return;
    }

    const nuevaPuntuacion = {
      correo: this.correo,
      puntuacion: this.puntuacion,
      serieId: this.idSerie
    };

    this.seriesService.enviarPuntuacion(nuevaPuntuacion).subscribe({
      next: () => {
        this.toastService.mostrarToast('Puntuada correctamente', 'success');
        this.cerrarModal();
        this.loadSerie();
      },
      error: err => {
        console.error(err);
        this.toastService.mostrarToast('Error al puntuar', 'danger');
      }
    });
  }
/*
  private calcularPuntMed() {
    if (this.series && this.series.ratings && this.series.ratings.length > 0) {
      const total = this.series.ratings.reduce((sum, rating) => sum + rating.puntuacion, 0);
      this.puntuacionMedia = total / this.series.ratings.length;
    } else {
      this.puntuacionMedia = 0;
    }
  }*/
}
