import { Routes } from '@angular/router';
import { HeroComponent } from './shared/hero/hero.component';
import { ContactFormComponent } from './shared/contact-form/contact-form.component';
import { ProjectsComponent } from './shared/projects/projects.component';
import { ResumeComponent } from './shared/resume/resume.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HeroComponent },
    { path: 'contact', component: ContactFormComponent},
    { path: 'projects', component: ProjectsComponent},
    { path: 'resume', component: ResumeComponent},

];


