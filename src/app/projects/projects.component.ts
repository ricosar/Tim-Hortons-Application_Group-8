import { Component, Input, signal, computed, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LikeService } from '../like.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { PortfolioService } from './portfolio.service';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [MatCardModule, CommonModule, FormsModule, MatIconModule, MatButtonModule],
  providers:[LikeService],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  @Input() darkMode: boolean = false;
  searchTerm = signal('');
  liked = signal<Set<number>>(new Set());
  projects: any[] = [];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.portfolioService.getPortfolio().subscribe(data => {
      this.projects = data;
    });
  }

  filteredProjects = computed(() => {
    const query = this.searchTerm().toLowerCase().trim();
    return query
      ? this.projects.filter(p =>
          p.title.toLowerCase().includes(query)
        )
      : this.projects;
  });

  toggleLike(id: number) {
    const likedSet = new Set(this.liked());
    likedSet.has(id) ? likedSet.delete(id) : likedSet.add(id);
    this.liked.set(likedSet);
  }

  isLiked(id: number): boolean {
    return this.liked().has(id);
  }
}







  


// projects=[
// {
//   title:'Database ',
//   subtitle:'Entity relationship diagram',
//   description:'As i am student of sdne program,i learnt databases and it was of my coursework.I made this entity relationship diagram which is creating relationships between each attribute and connecting eachother.I designed it to demonstrate relationships between each attribute. The shapes in diagram has its own function and makes the diagram presentable.',
//   image:'assets/databaseproject .png',
// },
// {
//   title:'cooking',
//   subtitle:'nachos',
//   description:'This is part of my personal project which i created in my starting journey ofcomputer science and relating with my passion for cooking and baking.',
//   image:'assets/cooking imagee .jpg',
// },
// {
//   title:'Ai and machinebased learning',
//   subtitle:'K-nearest Neighbours',
//   description:'This project was part of my coursework and my favourite subject. I created this using jupyter notebook.Knn is basically algorithm in machine learning used for classification and regression.',
//   image:'assets/knn.png',
// },
// {
//   title:'Artifical intelligence',
//   subtitle:'perceptron',
//   description:'This project was part of my coursework.The most challenging but interesting project.Perceptron is basically algorithm in machine learning which is used to represent the basic building block of a neutral network,when multiple perceptrons are connected with eachother neutral network is formed.It is the major part and component in machine learning.',
//   image:'assets/perceptron.png',
// },
// {
//   title:'Machine learning',
//   subtitle:'flask',
//   description:'It is a project i did recently in my computer science career, which is also related to machine learning and my passion.Flask is basically , a lightweight Python web framework and it is a popular choice for building APIs to serve machine learning models. ',
//   image:'assets/flask.png',
// },


// ]


