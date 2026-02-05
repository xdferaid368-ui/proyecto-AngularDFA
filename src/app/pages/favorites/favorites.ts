import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favorites.html'
})
export class Favorites implements OnInit {

  memes: any[] = [];

  constructor(private favService: FavoritesService) {}

  ngOnInit(): void {
    this.memes = this.favService.getFavorites();
  }

  remove(id: string): void {
    this.favService.removeFavorite(id);
    this.memes = this.favService.getFavorites();
  }
}
