import { Component, Input, InputSignal, input } from '@angular/core';
import { Monster } from '../../models/monster.model';

@Component({
  selector: 'app-playing-card',
  imports: [],
  templateUrl: './playing-card.html',
  styleUrl: './playing-card.css'
})
export class PlayingCard {

  // @Input({
  //   required: true,
  //   alias: 'my-monster',
  //   transform: (value: Monster) =>{
  //     value.hp = value.hp / 10;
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


}
