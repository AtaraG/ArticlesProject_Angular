import { computed, inject, Injectable, signal } from '@angular/core';
import { FakeArticle } from '../Data/article-fake-data';
import { ArticlesService } from './articles-service';

@Injectable({
  providedIn: 'root',
})
export class ProgressService {
  
  private articlesService = inject(ArticlesService); // הזרקה של הסרוויס עם הנתונים

  isUserCompletedRead(userId: string) {
    return computed(() => {
      const articles = this.articlesService.articles(); 
      const userArticles = articles.filter(a => String(a.userId) === String(userId));
      return userArticles.length > 0 && userArticles.every(a => a.isRead);
    });
  }
}
