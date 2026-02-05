import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MemesService } from '../../services/memes';

@Component({
  selector: 'app-memes',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './memes.html',
  styleUrl: './memes.css'
})
export class Memes implements OnInit {

  memes: any[] = [];
  cargando = true;

  constructor(private memesService: MemesService) {}

  ngOnInit(): void {
    this.memesService.getMemes().subscribe({
      next: (data) => {
        this.memes = data;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
      }
    });
  }
}
