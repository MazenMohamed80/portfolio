import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HeroService } from '../../core/services/heroService';
import { AdminHeroCard } from "./admin-hero-card/admin-hero-card";
import { IHero } from '../../core/models/hero.model';
import { AdminHeroForm } from "./admin-hero-form/admin-hero-form";

@Component({
  selector: 'app-admin-hero',
  imports: [AdminHeroCard, AdminHeroForm],
  templateUrl: './admin-hero.html',
  styleUrl: './admin-hero.css',
})
export class AdminHero implements OnInit{
  constructor(
    private _heroService: HeroService,
    private _cdr: ChangeDetectorRef,
  ) {}
  heros!: IHero[];
  ngOnInit(): void {
    this._heroService.getHero().subscribe( (data) => {
      this.heros = data;
      this._cdr.detectChanges();
      console.log(data);
    });
  }
}
