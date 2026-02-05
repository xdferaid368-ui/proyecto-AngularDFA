import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MemesService } from '../../services/memes';
import { FavoritesService } from '../../services/favorites';
@Component({
  selector: 'app-meme-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meme-detail.html',
  styleUrl: './meme-detail.css'
})
export class MemeDetail implements OnInit {

  meme: any;
  cargando = true;
  isFav = false;

  constructor(
    private route: ActivatedRoute,
    private memesService: MemesService,
    private favService: FavoritesService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    this.memesService.getMemes().subscribe(memes => {
      this.meme = memes.find(m => m.id === id);
      this.cargando = false;
      this.isFav = this.favService.isFavorite(this.meme.id);
    });
  }

  toggleFavorite(): void {
    if (this.isFav) {
      this.favService.removeFavorite(this.meme.id);
    } else {
      this.favService.addFavorite(this.meme);
    }
    this.isFav = !this.isFav;
  }
}
