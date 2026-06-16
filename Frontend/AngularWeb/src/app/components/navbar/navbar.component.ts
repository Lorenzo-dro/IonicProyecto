import {Component, inject} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {ShowService} from '../../services/show.service';
import {Category, TvShow} from '../../common/show';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {ShowModalComponent} from '../show-modal/show-modal.component';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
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

  addTvShow() {
    const modalRef = this.modalService.open(ShowModalComponent);
    modalRef.componentInstance.editar = false;
    modalRef.componentInstance.categoria = this.categoria;
    modalRef.result.then(() => {this.loadTvShows();}).catch(() => {this.loadTvShows()});
  }
}
