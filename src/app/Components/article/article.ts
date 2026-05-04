import { Component, inject, input } from '@angular/core';
import { ArticlesService } from '../../Services/articles-service';

@Component({
  selector: 'app-article',
  imports: [],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class Article {

 private articlesService =inject(ArticlesService)

 article = input.required<any>();

 onUpdateRead() {
    this.articlesService.updateArticleStatus(this.article().id);
  }

}
