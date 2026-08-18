import { Component } from '@angular/core';
import { Header } from "./shared/header/header";
import { Skills } from "./skills/skills";
import { Experience } from './experience/experience';
import { Education } from "./education/education";
import { Contact } from "./contact/contact";
import { Hero } from "./hero/hero";
import { Projects } from "./projects/projects";

@Component({
  selector: 'app-layouts',
  imports: [Header, Skills, Experience, Education, Contact, Hero, Projects],
  templateUrl: './layouts.html',
  styleUrl: './layouts.css',
})
export class Layouts {}
