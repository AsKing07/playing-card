import { Component, Input, InputSignal, OnChanges, SimpleChanges, computed, input } from '@angular/core';
import { Monster } from '../../models/monster.model';
import { MonsterTypeProperties } from '../../utils/monster.utils';

@Component({
  selector: 'app-playing-card',
  imports: [],
  templateUrl: './playing-card.html',
  styleUrl: './playing-card.css'
})
export class PlayingCard{

  // @Input({
  //   required: true,
  //   alias: 'my-monster',
  //   transform: (value: Monster) =>{
  //     value.hp = value.hp / 2;
  //     return value;
  //   }
  // }) monster : Monster = new Monster();

  monster: InputSignal<Monster> = input.required(
    {
      alias: 'my-monster',
      transform: (value: Monster) =>{
        value.hp = value.hp / 2;
        return value;
      }
    }
  );

  // monsterTypeIcon: string = 'assets/img/electric.png';
  monsterTypeIcon = computed(()=>{
    return MonsterTypeProperties[this.monster().type].imageUrl;
  })
  // backgroundColor: string = 'rgb(255, 255, 104)';
  backgroundColor = computed(()=>{
    return MonsterTypeProperties[this.monster().type].color;
  })



  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes['monster']) {
  //     if(changes['monster'].previousValue?.type !== changes['monster'].currentValue.type) {
  //       this.monsterTypeIcon = MonsterTypeProperties[this.monster.type].imageUrl;
  //       this.backgroundColor = MonsterTypeProperties[this.monster.type].color;
  //     }
  //   }
  // }
}