import { HttpClient } from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {ApiResponse, ApiTvCategories, ApiTvShow, ApiTvShows, TvShow} from '../common/show';
import {environment} from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ShowService {
  private readonly http: HttpClient = inject(HttpClient);

  constructor() { }
  getTvShows(): Observable<ApiTvShows> {
    return this.http.get<ApiTvShows>(environment.urlApi);
  }

  getOneTvShow(id: string): Observable<ApiTvShow> {
    return this.http.get<ApiTvShow>(environment.urlApi + 'tvshow/' + id);
  }

  getCategories(): Observable<ApiTvCategories> {
    return this.http.get<ApiTvCategories>(environment.urlApi + 'categories');
  }

  addTvShow(show: TvShow): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(environment.urlApi, show);
  }

  updateTvShow(show: TvShow): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(environment.urlApi + show._id, show);
  }

  deleteTvShow(id: string): Observable<ApiResponse> {
    return this.http.delete<ApiResponse>(environment.urlApi + id);
  }
}
