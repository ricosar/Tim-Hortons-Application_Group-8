import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Input } from '@angular/core';
@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
// name: string = 'Nabia Mahmood';
// role:string ='web developer';
// motto:string ='code';
 @Input() name!: string;
  @Input() role!: string;
  @Input() motto!: string;
  @Input() darkMode: boolean = false;


}
