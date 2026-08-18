import { Component, Input } from '@angular/core';
import { IHero } from '../../../core/models/hero.model';

@Component({
  selector: 'app-hero-card',
  imports: [],
  templateUrl: './hero-card.html',
  styleUrl: './hero-card.css',
})
export class HeroCard {
  imgaesBase = "http://localhost:3000"
  @Input() myHero!:IHero
}
