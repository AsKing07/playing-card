import { Component, input,  InputSignal, output, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {

search = model('Initial');

searchButtonClicked = output<void>({alias: 'onSubmit'});

searchClick() {
  this.searchButtonClicked.emit();
}
}
