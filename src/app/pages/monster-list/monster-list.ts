import { Component, computed, inject, model, signal } from '@angular/core';
import { Monster } from '../../models/monster.model';
import { MonsterService } from '../../services/monster/monster';
import { CommonModule } from '@angular/common';
import { PlayingCard } from '../../components/playing-card/playing-card';
import { SearchBar } from '../../components/search-bar/search-bar';

@Component({
  selector: 'app-monster-list',
  standalone: true,
  imports: [CommonModule, PlayingCard, SearchBar],
  templateUrl: './monster-list.html',
  styleUrl: './monster-list.css'
})
export class MonsterList {

    monsterService = inject(MonsterService);

    monsters = signal<Monster[]>([]);
    search = model('');

    filteredMonsters = computed(() => {
        return this.monsters().filter(monster => monster.name.includes(this.search()));
    })

      selectedMonsterIndex= signal<number>(0);
  selectedMonster = computed(()=>{
    return this.monsters()[this.selectedMonsterIndex()];
  })

    constructor() {
        this.monsters.set(this.monsterService.getAll());
    }

    addGenericMonster() {
        const monster = new Monster();
        this.monsterService.add(monster);
        this.monsters.set(this.monsterService.getAll());
    }

     toggleMonster() {
        this.selectedMonsterIndex.set((this.selectedMonsterIndex() + 1) % this.monsters.length);
    }

}