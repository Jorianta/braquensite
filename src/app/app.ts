import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppNavBarComponent } from "./nav-bar/app-tool-bar.component";
import { BannerComponent } from './components/banner.component';
import { ColorThemeService } from './services/colortheme.service';
import { GalleryPage } from './pages/Gallery.component';
import { GalleryService } from './services/gallery.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppNavBarComponent, BannerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',

})
export class App {
  protected readonly title = signal('braquen');

  rr = inject(GalleryService)

}
