import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-movie-search',
  templateUrl: './movie-search.component.html',
  styleUrls: ['./movie-search.component.css']
})
export class MovieSearchComponent {

  searchTerm: string;
  searchResults: any;

  constructor(private http: HttpClient) { }

  search(): void {
    if (this.searchTerm) {
      this.http.get(`http://www.omdbapi.com/?apikey=YOUR_API_KEY&s=${this.searchTerm}`)
        .subscribe((data: any) => {
          this.searchResults = data;
        });
    }
  }

  getMovieDetails(id: string): void {
    // Implement method to get and display movie details
  }
}
