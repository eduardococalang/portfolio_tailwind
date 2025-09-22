import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  anda = "assets/images/project/anda.png";
  junta = "assets/images/project/junta.png";
  vecin = "assets/images/project/vecin.png";

}
