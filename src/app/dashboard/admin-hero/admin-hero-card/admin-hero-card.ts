import { Component, Input } from '@angular/core';
import { IHero } from '../../../core/models/hero.model';
@Component({
  selector: 'app-admin-hero-card',
  imports: [],
  templateUrl: './admin-hero-card.html',
  styleUrl: './admin-hero-card.css',
})
export class AdminHeroCard {
  @Input() myHero!:IHero
}
