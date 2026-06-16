import {inject, Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {ApiTvCategories, ApiTvShow, ApiTvShows, Categories, TvShow} from "../common/myApi";
import {environment} from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class DataServiceService {
  private http: HttpClient = inject(HttpClient);

  constructor() { }
  getSeries(): Observable<ApiTvShows> {
    return this.http.get<ApiTvShows>(environment.url + '/');
  }

  getCategorias(): Observable<ApiTvCategories> {
    return this.http.get<ApiTvCategories>(environment.url + '/categories');
  }

  getSearch(textoBuscar: string): Observable<any[]> {
    return this.http.get<any[]>(environment.url + '/plot/' + textoBuscar);
  }

  getSeriesByCategoria(categoria: string): Observable<ApiTvShows> {
    return this.http.get<ApiTvShows>(environment.url + '/categories/' + categoria);
  }

  getOneSerie(id: string): Observable<ApiTvShow> {
    return this.http.get<ApiTvShow>(environment.url + '/tvshow/' + id);
  }

  enviarPuntuacion(puntuacion: {correo: string; puntuacion: number; serieId: string}): Observable<any> {
    return this.http.post(environment.url + '/puntuacion/', puntuacion);
  }
}
