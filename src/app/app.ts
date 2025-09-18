import { Component, signal } from '@angular/core';
import { PlayingCard } from "./components/playing-card/playing-card";
import { Monster } from './models/monster.model';
import { SearchBar } from "./components/search-bar/search-bar";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [PlayingCard, SearchBar],

})
export class App {

  count: number = 0;
  search: string= '';

  monster1! : Monster;
  monster2! : Monster;

  constructor() {
    this.monster1 = new Monster();
    this.monster1.name = "Pikachu";
    this.monster1.hp = 12;
    this.monster1.figureCaption = "N°025 Pikachu";
    this.monster1.attackName = "Electric Shock";
    this.monster1.attackStrength = 20;
    this.monster1.attackDescription = "A jolt of electricity that causes paralysis.";

    this.monster2 = new Monster();
    this.monster2.name = "Bulbasaur";
    this.monster2.hp = 15;
    this.monster2.figureCaption = "N°001 Bulbasaur";
    this.monster2.attackName = "Vine Whip";
    this.monster2.attackStrength = 15;
    this.monster2.attackDescription = "Strikes the foe with slender, whiplike vines.";
  }

  increaseCount() {
    this.count++;
  }

  updateSearch(value: string) {
    this.search = value;
  }

}
