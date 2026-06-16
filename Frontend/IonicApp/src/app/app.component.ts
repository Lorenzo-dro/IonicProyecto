import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import {MenuComponent} from "./components/menu/menu.component";
import {HeaderPage} from "./components/header/header.page";
import {FabComponent} from "./pages/fab/fab.component";
import {TabPage} from "./pages/tab/tab.page";
import {register} from "swiper/element/bundle";
register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, MenuComponent, HeaderPage, FabComponent, TabPage],
})
export class AppComponent {
  constructor() {}
}
