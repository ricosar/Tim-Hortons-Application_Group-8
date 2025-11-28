import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MaterialModule} from './modules/material-ui.module';
import {CommonModule} from '@angular/common';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { ProjectsComponent } from './projects/projects.component';
import { MatCardModule } from '@angular/material/card';
import { MatToolbar } from '@angular/material/toolbar';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { LikeService } from './like.service';
import { RouterLink,RouterLinkActive } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MaterialModule,CommonModule,AboutComponent,ContactComponent,FooterComponent,HeaderComponent,ProjectsComponent,MatCardModule,MatToolbar,FormsModule,MatIconModule,RouterLink,RouterLinkActive],
  providers:[LikeService],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  darkMode: boolean = false; 
  title = 'Assignemnt1NabiaMahmood';

  name = 'Nabia Mahmood';
  role = 'Web Developer';
  motto = 'Code';
 

  socials = {
    instagram: 'https://instagram.com/in/nabia-mahmood7',
    linkedin: 'https://linkedin.com/in/nabia-mahmood',
    youtube: 'https://youtube.com/@nabia-mahmood',
  };

  technologies = ['Angular', 'Angular Material', 'HTML', 'CSS', 'TypeScript'];

  
  projects = [
  {
    id: 1,
    title: 'Database',
    subtitle: 'Entity relationship diagram',
    description: 'As I am a student of the SDNE program, I learnt databases and this was part of my coursework. I made this entity relationship diagram to demonstrate relationships between attributes. The shapes in the diagram have their own functions and make it visually presentable.',
    image: 'assets/databaseproject .png',
    important: true
  },
  {
    id: 2,
    title: 'Cooking',
    subtitle: 'Nachos',
    description: 'This is part of my personal project, combining my early computer science learning with my passion for cooking and baking.',
    image: 'assets/cooking imagee .jpg',
    important: false
  },
  {
    id: 3,
    title: 'AI and Machine Learning',
    subtitle: 'K-Nearest Neighbours',
    description: 'This project was part of my coursework and my favorite subject. Created in Jupyter Notebook, it uses KNN (K-nearest neighbors), a machine learning algorithm for classification and regression.',
    image: 'assets/knn.png',
    important: true
  },
  {
    id: 4,
    title: 'Artificial Intelligence',
    subtitle: 'Perceptron',
    description: 'This challenging yet interesting project was part of my coursework. The Perceptron is a basic building block of a neural network. Multiple perceptrons form a network, which is central to machine learning.',
    image: 'assets/perceptron.png',
    important: true
  },
  {
    id: 5,
    title: 'Machine Learning',
    subtitle: 'Flask',
    description: 'A recent project where I used Flask, a lightweight Python web framework, to serve machine learning models via an API.',
    image: 'assets/flask.png',
    important: false
  }
];


}
