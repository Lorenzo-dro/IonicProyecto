import {Component, inject, Input, OnInit} from '@angular/core';
import {TvShow} from '../../common/show';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {ShowService} from '../../services/show.service';
import {FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faPlusCircle} from '@fortawesome/free-solid-svg-icons';
import {NgForOf} from '@angular/common';

interface Category {
  name: string;
  img: string;
  _id: string;
}

@Component({
  selector: 'app-show-modal',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FaIconComponent,
    NgForOf
  ],
  templateUrl: './show-modal.component.html',
  styleUrl: './show-modal.component.css'
})
export class ShowModalComponent implements OnInit{
  @Input() serie!: TvShow;
  @Input({ required: true }) editar!: boolean;

  activeModal: NgbActiveModal = inject(NgbActiveModal);
  private readonly tvService: ShowService = inject(ShowService);
  private readonly formBuilder: FormBuilder = inject(FormBuilder);

  formTvShow: FormGroup = this.formBuilder.group({
    _id: [''],
    posters: this.formBuilder.array([]),
    title: [''],
    categories: this.formBuilder.array([]),
    episodes: [0],
    year: [0],
    plot: [''],
    newCategory: [''],
    newCategoryImageUrl: ['']
  });

  categoriaList: Category[] = [
    {
      name: 'Drama',
      img: 'https://cdn-icons-png.flaticon.com/256/7603/7603233.png',
      _id: '1',
    },
    {
      name: 'Romance',
      img: 'https://cdn-icons-png.flaticon.com/256/1216/1216649.png',
      _id: '2',
    },
    {
      name: 'Action',
      img: 'https://cdn-icons-png.flaticon.com/256/16996/16996097.png',
      _id: '3',
    },
    {
      name: 'Mystery',
      img: 'https://cdn-icons-png.flaticon.com/256/11218/11218277.png',
      _id: '4',
    },
    {
      name: 'Comedy',
      img: 'https://cdn-icons-png.flaticon.com/512/6637/6637195.png',
      _id: '5',
    },
    {
      name: 'Adventure',
      img: 'https://cdn-icons-png.flaticon.com/256/5965/5965447.png',
      _id: '6',
    },
    {
      name: 'Fantasy',
      img: 'https://images.freeimages.com/image/thumbs/bd2/dragon-duo-png-masterpiece-5690524.png',
      _id: '7',
    },
    {
      name: 'Crime',
      img: 'https://cdn-icons-png.flaticon.com/256/8359/8359981.png',
      _id: '8',
    },
    {
      name: 'Fiction',
      img: 'https://cdn-icons-png.flaticon.com/256/10757/10757677.png',
      _id: '9',
    },
  ]

  protected readonly faPlusCircle = faPlusCircle;

  constructor() {
    this.addNewCategory();
  }


  get title(): any{
    return this.formTvShow.get('title');
  }

  get year(): any{
    return this.formTvShow.get('year');
  }

  get plot(): any{
    return this.formTvShow.get('plot');
  }

  get posters(): FormArray {
    return this.formTvShow.get('posters') as FormArray;
  }

  get categories(): FormArray {
    return this.formTvShow.get('categories') as FormArray;
  }

  get episodes(): any{
    return this.formTvShow.get('episodes');
  }

  get newCategory(): any{
    return this.formTvShow.get('newCategory');
  }

  ngOnInit() {
    if (this.editar && this.serie) {
      this.formTvShow.patchValue(this.serie);

      this.posters.clear();
      this.categories.clear();
      this.serie.posters.forEach((poster: string) => this.addPoster(poster));

      if (this.serie.categories && this.serie.categories.length > 0) {

      }
    } else {
      this.formTvShow.reset();
    }
  }

  addNewCategory() {
    const newCategoria: FormGroup = this.formBuilder.group({
      name: ['', Validators.required],
      img: ['', Validators.required],
      selectedCategory: [null, Validators.required]
    });
    this.categories.push(newCategoria);
  }

  deleteCategory(index: number) {
    this.categories.removeAt(index);
  }

  private createCategoryFormGroup(category: Category): FormGroup {
    return this.formBuilder.group({
      _id: [category._id],
      name: [category.name, Validators.required],
      img: [category.img, Validators.required],
    });
  }

  getSelectedCategory(index: number): Category | undefined {
    return this.categories.at(index).value; // Return the entire object
  }

  addPoster(url: string = '') {
    const posterControl = this.formBuilder.control(url, Validators.required);
    this.posters.push(posterControl);
  }

  deletePoster(index: number) {
    this.posters.removeAt(index);
  }

  onSubmit() {
    console.log(this.getSelectedCategory(0));

    const newCategoryName = this.formTvShow.get('newCategory')?.value;
    const newCategoryImageUrl = this.formTvShow.get('newCategoryImgUrl')?.value;

    if (newCategoryName) {
      const myNewCategory: Category = {
        name: newCategoryName,
        img: newCategoryImageUrl || 'https://via.placeholder.com/150',
        _id: (this.categoriaList.length + 1).toString()
      };

      this.categoriaList.push(myNewCategory);

      const newCategoria: FormGroup = this.formBuilder.group({
        name: [myNewCategory.name, Validators.required],
        img: [myNewCategory.img, Validators.required],
        selectedCategory: [myNewCategory._id, Validators.required]
      });
      this.categories.push(newCategoria);

      this.formTvShow.patchValue({newCategory: '', newCategoryImageUrl: ''});
    }

    this.categories.getRawValue().forEach((item, index) => {
      const selectedCategory = this.getSelectedCategory(index);
      console.log('Selected Category:', selectedCategory);
    });

    console.log(this.formTvShow.getRawValue());

    if (this.editar) {
      this.tvService.updateTvShow(this.formTvShow.getRawValue()).subscribe({
        next: (value) => {
          console.log(value);
        },
        complete: () => {
          console.log('Updated');
          this.activeModal.dismiss();
        },
        error: (err) => {
          console.error(err.message);
        }
      });
    } else {
      this.tvService.addTvShow(this.formTvShow.getRawValue()).subscribe({
        next: (value) => {
          console.log(value);
        },
        complete: () => {
          console.log('Tv Show added');
          this.activeModal.dismiss();
        },
        error: (err) => {
          console.error(err.message);
        }
      });
    }
  }

  onCategoryChange(index: number) {
    const selectedCategoryId = this.categories.controls[index].get('selectedCategory')?.value;
    const selectedCategory = this.categoriaList.find(cat => cat._id === selectedCategoryId);

    if (selectedCategoryId) {
      const selectedCategory = this.categoriaList.find(cat => cat._id === selectedCategoryId);

      if (selectedCategory) {
        this.categories.at(index).patchValue({
          name: selectedCategory.name,
          img: selectedCategory.img,
        });
      }
    } else {
      this.categories.at(index).patchValue({
        name: '',
        img: '',
      });
    }
  }
}
