import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Input } from '@angular/core';
@Component({
  selector: 'app-footer',
  imports: [MatToolbarModule,CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
//  technologies=['angular','angular material','typescript','html','css']
@Input() technologies!: string[];
  @Input() name!: string;  
@Input() darkMode: boolean = false;

}
