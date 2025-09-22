import { Component, OnInit, effect, inject, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from "./shared/hero/hero.component";
import { ResumeComponent } from "./shared/resume/resume.component";
import { ProjectsComponent } from "./shared/projects/projects.component";
import { ContactFormComponent } from "./shared/contact-form/contact-form.component";



@Component({
  selector: 'app-root',
  imports: [HeaderComponent, HeroComponent, ResumeComponent, ProjectsComponent, ContactFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  
  private router = inject(Router);

  ngOnInit() {
    this.router.events.subscribe({
      next: (event) => {
        if (event instanceof NavigationEnd) {
          const fragment = this.router.parseUrl(event.url).fragment;
          if (fragment) {
            this.scrollToElement(fragment);
          }
        }
      }
    });
  }

  scrollToElement(elementId: string): void {
    setTimeout(() => {
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }, 100);
  }
}