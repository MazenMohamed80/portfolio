import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HeroCard } from './hero-card/hero-card';
import { IHero } from '../../core/models/hero.model';
import { HeroService } from '../../core/services/heroService';

@Component({
  selector: 'app-hero',
  imports: [HeroCard],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements OnInit {
  constructor(
    private _heroService: HeroService,
    private _cdr: ChangeDetectorRef,
  ) {}
  heros!: IHero[];
  ngOnInit(): void {
    this._heroService.getHero().subscribe((data) => {
      this.heros = data;
      this._cdr.detectChanges();
    });
  }
}
