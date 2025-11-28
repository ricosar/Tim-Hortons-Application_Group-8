import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
aboutText: string = 'Hi! My name is Nabia Mahmood and I am a computer student. I love coffee and coding!';
}
