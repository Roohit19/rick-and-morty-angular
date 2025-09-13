import { Component, OnInit } from '@angular/core';
import { CharacterService } from '../../services/character.service';

@Component({
  selector: 'app-character-list',
  templateUrl: './character-list.component.html',
  styleUrls: ['./character-list.component.css'],
})
export class CharacterListComponent implements OnInit {
  characters: any[] = []; 
  suggestions: string[] = []; 
  filters = { name: '', species: '', gender: '' }; 
  errorMessage = '';
  isLoading = false;

  constructor(private characterService: CharacterService) {}

  ngOnInit(): void {
    this.loadCharacters(); 
  }

  loadCharacters(params?: any): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.characterService.getCharacters(params).subscribe({
      next: (response) => {
        this.characters = response.results || [];
        this.isLoading = false;

      
        if (params?.name) {
          this.suggestions = this.characters.map((c) => c.name);
        }
      },
      error: (err) => {
        this.characters = [];
        this.isLoading = false;
        this.suggestions = [];
        if (err && err.status === 404) {
          this.errorMessage = 'No characters found.';
        } else {
          this.errorMessage = 'Error fetching characters.';
        }
        console.error('Error fetching characters:', err);
      },
    });
  }

  searchCharacters(): void {
    const params: any = {};
    const name = (this.filters.name || '').trim();

    if (name) params.name = name;
    if (this.filters.species) params.species = this.filters.species;
    if (this.filters.gender) params.gender = this.filters.gender;

    if (Object.keys(params).length === 0) {
      this.loadCharacters(); 
    } else {
      this.loadCharacters(params);
    }
  }

  onNameChange(): void {
    const name = (this.filters.name || '').trim();
    if (name.length > 1) {
    
      this.loadCharacters({ name });
    } else {
      this.suggestions = [];
    }
  }

  selectSuggestion(name: string): void {
    this.filters.name = name;
    this.suggestions = [];
    this.loadCharacters({ name });
  }
}
