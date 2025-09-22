import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-resume',
  imports: [CommonModule],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css'
})
export class ResumeComponent {

  angular = "assets/images/angular.png";
  java = "assets/images/java.png";
  spring = "assets/images/spring.webp";
  node = "assets/images/node.png";
  mongo = "assets/images/mongo.png";
  sql = "assets/images/sql.png";

}
