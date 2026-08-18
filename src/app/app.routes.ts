import { Routes } from '@angular/router';
import { Layouts } from './layouts/layouts';
import { Dashboard } from './dashboard/dashboard';
import { AdminHero } from './dashboard/admin-hero/admin-hero';
import { AdminSkills } from './dashboard/admin-skills/admin-skills';
import { AdminExperience } from './dashboard/admin-experience/admin-experience';
import { AdminProjects } from './dashboard/admin-projects/admin-projects';
import { AdminEducation } from './dashboard/admin-education/admin-education';
import { AdminMessages } from './dashboard/admin-messages/admin-messages';

export const routes: Routes = [
  {
    path: '',
    component: Layouts
  },{
    path: 'dashboard',
    component: Dashboard,
    children: [
      {path: '', component: AdminHero},
      {path: 'skills', component: AdminSkills},
      {path: 'experience', component: AdminExperience},
      {path: 'projects', component: AdminProjects},
      {path: 'education', component: AdminEducation},
      {path: 'messages', component: AdminMessages},

    ]
  }
];
