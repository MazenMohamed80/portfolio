import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { IHero } from '../../../core/models/hero.model';
import { HeroService } from '../../../core/services/heroService';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin-hero-form',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-hero-form.html',
  styleUrl: './admin-hero-form.css',
})
export class AdminHeroForm implements OnInit {
  constructor(
    private _heroService: HeroService,
    private _cdr: ChangeDetectorRef,
  ) {}
  @Input() myHero!: IHero;
  success: string | null = null;
  myForm: FormGroup = new FormGroup({
    fullName: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(150),
    ]),
    headLine: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(150),
    ]),
    desc: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(300),
    ]),
    location: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(150),
    ]),
    languages: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(150),
    ]),
    summary: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(150),
    ]),
    img: new FormControl(null),
  });
  onSubmit() {
    console.log(this.myForm.value);
    let formData = new FormData();
    this._cdr.detectChanges();
    formData.append('fullName', this.myForm.get('fullName')?.value ?? '');
    formData.append('headLine', this.myForm.get('headLine')?.value ?? '');
    formData.append('desc', this.myForm.get('desc')?.value as string);
    formData.append('location', this.myForm.get('location')?.value as string);
    formData.append('languages', this.myForm.get('languages')?.value as string);
    if (this.myForm.get('img')) {
      formData.append('img', this.myForm.get('img')?.value);
    }
    this._cdr.detectChanges();
    this._heroService.putHero(formData).subscribe({
      next: (res) => {
        this.success = 'Updated Successfully';
        console.log(res);
        this._cdr.detectChanges();
      },
      error: (res) => {
        console.log(res);
        this._cdr.detectChanges()
      },
    });
  }
  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.myForm.patchValue({ img: file });
    }
  }
  ngOnInit(): void {
    this.myForm.patchValue({
      fullName: this.myHero.fullName,
      desc: this.myHero.desc,
      img: this.myHero.img,
      headLine: this.myHero.headLine,
      languages: this.myHero.languages,
      summary: this.myHero.summary,
      location: this.myHero.location,
    });
  }
}
