import { Component, OnInit, ViewChild, ElementRef, Input } from '@angular/core';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent implements OnInit {
  // Spaceflight News API: kostenlos, ohne API-Key, CORS offen.
  // (Alpha Vantage NEWS_SENTIMENT ist inzwischen nur noch im Bezahl-Abo verfügbar.)
  url = 'https://api.spaceflightnewsapi.net/v4/articles/?limit=12';
  public error = false;
  public newsJson: any[] = [];
  public loading = true;

  @ViewChild('title') title!: ElementRef;

  ngOnInit(): void {
    this.loadNews();
  }


  /**
   * This function loads the json with the daily news from the API and saves it localy
   *
   */
  async loadNews() {
    try {
      const response = await fetch(this.url);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const responseAsJson = await response.json();
      this.newsJson = responseAsJson['results'].map((article: any) => ({
        title: article.title,
        source: article.news_site,
        banner_image: article.image_url,
        summary: article.summary,
        url: article.url,
      }));
    } catch {
      this.error = true;
    }
    this.loading = false;
  }
}
