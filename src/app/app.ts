import { Component, computed, effect, signal } from '@angular/core';
import { PlayingCard } from "./components/playing-card/playing-card";
import { Monster } from './models/monster.model';
import { SearchBar } from "./components/search-bar/search-bar";
import { MonsterType } from './utils/monster.utils';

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

  monsters!: Monster[] ;
  selectedMonsterIndex= signal<number>(0);
  selectedMonster = computed(()=>{
    return this.monsters[this.selectedMonsterIndex()];
  })


  constructor() {

    this.monsters = [];

    const monster1 = new Monster ();
    monster1.name = "Pikachu";
    monster1.hp = 12;
    monster1.figureCaption = "N°025 Pikachu";
    monster1.attackName = "Electric Shock";
    monster1.attackStrength = 20;
    monster1.attackDescription = "A jolt of electricity that causes paralysis.";
    this.monsters.push(monster1);

    const monster2 = new Monster ();
    monster2.name = "Bulbasaur";
    monster2.image = "assets/img/bulbasaur.png";
    monster2.type = MonsterType.PLANT;
    monster2.hp = 60;
    monster2.figureCaption = "N°001 Bulbasaur";
    monster2.attackName = "Vine Whip";
    monster2.attackStrength = 15;
    monster2.attackDescription = "Strikes the foe with slender, whiplike vines.";
    this.monsters.push(monster2);


    effect(() => {
      console.log(`Le monstre sélectionné est : ${this.selectedMonster().name}`);
    });
  }

  increaseCount() {
    this.count++;
  }

  updateSearch(value: string) {
    this.search = value;
  }

 toggleMonster() {
        this.selectedMonsterIndex.set((this.selectedMonsterIndex() + 1) % this.monsters.length);
    }

}
