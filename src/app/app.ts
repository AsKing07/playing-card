import { Component, computed, effect, inject, model, signal } from '@angular/core';
import { PlayingCard } from "./components/playing-card/playing-card";
import { Monster } from './models/monster.model';
import { SearchBar } from "./components/search-bar/search-bar";
import { MonsterType } from './utils/monster.utils';
import { CommonModule } from '@angular/common';
import { MonsterService } from './services/monster/monster';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule,PlayingCard, SearchBar],

})
export class App {

  monsterService = inject(MonsterService)

  monsters = signal<Monster[]>([]);

  search = model<string>('');
  filteredMonsters = computed(()=>{
    return this.monsters().filter(monster => monster.name.toLowerCase().includes(this.search().toLowerCase()));
  })


  selectedMonsterIndex= signal<number>(0);
  selectedMonster = computed(()=>{
    return this.monsters()[this.selectedMonsterIndex()];
  })


  constructor() {

    this.monsterService.hello();
    this.monsters.set(this.monsterService.getAll());
    effect(() => {
      console.log(`Le monstre sélectionné est : ${this.selectedMonster().name}`);
    });
  }


  addGenericMonster() {
    const monster = new Monster();
    this.monsterService.add(monster);
    this.monsters.set(this.monsterService.getAll());
  }
 

  updateSearch(value: string) {
    this.search.set(value);
  }

 toggleMonster() {
        this.selectedMonsterIndex.set((this.selectedMonsterIndex() + 1) % this.monsters.length);
    }

}
