import { Injectable } from '@angular/core';
import { Monster } from '../../models/monster.model';
import { MonsterType } from '../../utils/monster.utils';

@Injectable({
  providedIn: 'root'
})
export class MonsterService {
  monsters: Monster[] = [];
  currentId: number = -1;

  constructor() { 
this.load();
  }

  private save()
  {
    localStorage.setItem('monsters', JSON.stringify(this.monsters));
  }

  private load()
  {
    const monstersData = localStorage.getItem('monsters');
    if (monstersData) {
      this.monsters = JSON.parse(monstersData).map((monsterJson:any)=>Object.assign(new Monster(), monsterJson));
    }
    else{
      this.init();
      this.save();
    }
  }

  private init()
  {
    this.monsters = [];


    const monster1 = new Monster ();
    monster1.id = 0;
    monster1.name = "Pikachu";
    monster1.hp = 12;
    monster1.figureCaption = "N°025 Pikachu";
    monster1.attackName = "Electric Shock";
    monster1.attackStrength = 20;
    monster1.attackDescription = "A jolt of electricity that causes paralysis.";
    this.monsters.push(monster1);
    this.currentId++;
    console.log("monster1 id:0", monster1);

    const monster2 = new Monster ();
    monster2.name = "Bulbasaur";
    monster2.image = "assets/img/bulbasaur.png";
    monster2.type = MonsterType.PLANT;
    monster2.hp = 60;
    monster2.figureCaption = "N°001 Bulbasaur";
    monster2.id = 1;
    monster2.attackName = "Vine Whip";
    monster2.attackStrength = 15;
    monster2.attackDescription = "Strikes the foe with slender, whiplike vines.";
    this.monsters.push(monster2);
    this.currentId++;
    console.log("monster2 id:1", monster2);

    const monster3 = new Monster();
    monster3.name = "Carapuce";
    monster3.image = "assets/img/cara.png";
    monster3.type = MonsterType.WATER;
    monster3.hp = 60;
    monster3.id = 2;
    monster3.figureCaption = "N°003 Car";
    this.monsters.push(monster3);
    this.currentId++;

    const monster4 = new Monster();
    monster4.name = "Sala";
    monster4.image = "assets/img/sala.jpg";
    monster4.type = MonsterType.FIRE;
    monster4.hp = 60;
    monster4.id = 3;
    monster4.figureCaption = "N°004 Sala";
    this.monsters.push(monster4);
    this.currentId++;
  }

  hello() {
    return 'Hello, Monster!';
  }

  getAll()
  {
    return this.monsters.map(monster=> monster.copy());
  }

  get(id: number): Monster | undefined
  {
    console.log("get monster with id:", id);
    console.log(this.monsters[id]);
    const monster = this.monsters.find(monster => monster.id === id);
    return monster ? monster.copy() : undefined;
  }

  add(monster: Monster): Monster
  {
    const monsterCopy = monster.copy();
    monsterCopy.id = this.currentId;
    this.monsters.push(monsterCopy);
    this.currentId++;
    this.save();
    return monsterCopy;
  }

  update(monster: Monster): Monster
  {
    const monsterCopy = monster.copy();
    const monsterIndex = this.monsters.findIndex(m => m.id === monsterCopy.id);
  
    if (monsterIndex !== -1) {
      this.monsters[monsterIndex] = monsterCopy;
      this.save();
    }
    
    return monsterCopy;
  }

  delete(id: number): void {
    const monsterIndex = this.monsters.findIndex(monster => monster.id === id);
    if (monsterIndex !== -1) {
      this.monsters.splice(monsterIndex, 1);
      this.save();
    }
  }



}
