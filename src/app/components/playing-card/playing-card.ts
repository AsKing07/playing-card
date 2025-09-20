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

  monster: InputSignal<Monster> = input.required(
    {
      alias: 'my-monster',
      transform: (value: Monster) =>{
        value.hp = value.hp / 2;
        return value;
      }
    }
  );

  monsterTypeIcon = computed(()=>{
    return MonsterTypeProperties[this.monster().type].imageUrl;
  })

  backgroundColor = computed(()=>{
    return MonsterTypeProperties[this.monster().type].color;
  })
}