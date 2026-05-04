import { computed, Injectable, signal } from '@angular/core';
import { FakeArticle } from '../Data/article-fake-data';

@Injectable({
  providedIn: 'root',
})
export class ArticlesService {
    private articleSignal = signal(FakeArticle);

    articles=this.articleSignal.asReadonly();

    getArticlesByUserId(userid: string) {
      return this.articles().filter(a => a.userId === userid);
    }

    // פונקציה לעדכון סטטוס הקריאה
  updateArticleStatus(articleId: string) {
    this.articleSignal.update(allArticles =>
      allArticles.map(article =>
        article.id === articleId
          ? { ...article, isRead: !article.isRead }
          : article
  ));}
  //בדיקת סטטוס קריאת המאמרים
//  isUserCompletedRead(userId: string) {
//   return computed(() => {
//     const userArticles = this.articles().filter(a => String(a.userId) === String(userId));
//     return userArticles.length > 0 && userArticles.every(a => a.isRead === true);
//   });
// }
}
