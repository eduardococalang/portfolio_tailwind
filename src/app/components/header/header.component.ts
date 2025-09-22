import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { allAnimations } from '../../animations';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule],
  animations: allAnimations,
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}
