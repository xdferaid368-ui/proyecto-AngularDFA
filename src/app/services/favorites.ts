import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private storageKey = 'memes-favoritos';

  constructor() {}

  getFavorites(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  addFavorite(meme: any): void {
    const favs = this.getFavorites();
    // Evita duplicados
    if (!favs.find((m: any) => m.id === meme.id)) {
      favs.push(meme);
      localStorage.setItem(this.storageKey, JSON.stringify(favs));
    }
  }

  removeFavorite(id: string): void {
    const favs = this.getFavorites().filter(m => m.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(favs));
  }

  isFavorite(id: string): boolean {
    return this.getFavorites().some(m => m.id === id);
  }
}
