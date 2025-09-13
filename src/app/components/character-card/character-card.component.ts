import { Component, Input, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-character-card',
  templateUrl: './character-card.component.html',
  styleUrls: ['./character-card.component.css'],
})
export class CharacterCardComponent implements OnInit {
  @Input() character: any;
  firstEpisodeName: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    if (this.character.episode && this.character.episode.length > 0) {
      const firstEpisodeUrl = this.character.episode[0];

      this.http.get<any>(firstEpisodeUrl).subscribe({
        next: (data) => (this.firstEpisodeName = data.name),
        error: () => (this.firstEpisodeName = 'Unknown'),
      });
    }
  }
}
