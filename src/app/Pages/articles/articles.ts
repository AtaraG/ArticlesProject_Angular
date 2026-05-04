import { Component, computed, inject, input } from '@angular/core';
import { ArticlesService } from '../../Services/articles-service';
import { Article } from "../../Components/article/article";
import { RouterLink } from '@angular/router';
import { ProgressService } from '../../Services/progress-service';

@Component({
  selector: 'app-articles',
  imports: [Article,RouterLink],
  templateUrl: './articles.html',
  styleUrl: './articles.css',
})
export class Articles {

  private progressService=inject(ProgressService)
  private articlesService = inject(ArticlesService);

  Userid = input.required<string>();

  userArticles = computed(() => {
    return this.articlesService.getArticlesByUserId(this.Userid());    
  });

  isAllRead = computed(() => {
    return this.progressService.isUserCompletedRead(this.Userid())();
  });

}

