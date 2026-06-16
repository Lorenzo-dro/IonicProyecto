import {Component, inject} from '@angular/core';
import {ShowService} from '../../services/show.service';
import {Category, TvShow} from '../../common/show';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {ShowModalComponent} from '../show-modal/show-modal.component';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faPen} from '@fortawesome/free-solid-svg-icons/faPen';
import {faTrashCan} from '@fortawesome/free-solid-svg-icons/faTrashCan';

@Component({
  selector: 'app-showlist',
  imports: [
    FaIconComponent
  ],
  templateUrl: './showlist.component.html',
  styleUrl: './showlist.component.css'
})
export class ShowlistComponent {
  private readonly tvService: ShowService = inject(ShowService);
  private readonly modalService: NgbModal = inject(NgbModal);

  tvShow: TvShow[] = [];
  categoria: Category[] = [];

  constructor() {
    this.loadTvShows();
  }

  private loadTvShows() {
    this.tvService.getTvShows().subscribe(
      {
        next: value => {
          console.log(value);
          this.tvShow = value.data;
        },
        error: error => {
          console.error(error.message);
        },
        complete: () => {
          console.log('TV Shows loaded');
        }
      }
    )

    this.tvService.getCategories().subscribe(
      {
        next: value => {
          console.log(value);
          this.categoria = value.data
        },
        error: error => {
          console.error(error.message);
        },
        complete: () => {
          console.log('Categories loaded');
        }
      }
    )
  }

  loadTvShow(serie: TvShow) {
    const modalRef = this.modalService.open(ShowModalComponent);
    modalRef.componentInstance.serie = serie;
    modalRef.componentInstance.editar = true;
    modalRef.componentInstance.categoria = this.categoria;
    modalRef.result.then(() => {this.loadTvShows();}).catch(() => {this.loadTvShows()});
  }

  deleteTvShow(serie: TvShow) {
    if (confirm('Are you sure you want to delete ' + serie.title +'?')) {
      this.tvService.deleteTvShow(serie._id).subscribe(
        {
          next: value => {
            console.log(value);
            this.loadTvShows();},
          error: error => {
            console.error(error.message)},
        }
      )
    }
  }

  protected readonly faPen = faPen;
  protected readonly faTrashCan = faTrashCan;
}
