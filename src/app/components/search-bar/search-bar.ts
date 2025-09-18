import { Component, input,  InputSignal, output, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {

// @Input() search = 'Initial';
// search : InputSignal<string> = input('blabla');
search = model('Initial');

// @Output() searchChange = new EventEmitter<string>();
// searchChange = output<string>();

// @Output('onSubmit') searchButtonClicked = new EventEmitter();
searchButtonClicked = output<void>({alias: 'onSubmit'});

searchClick() {
  // console.log("Search button clicked");
  this.searchButtonClicked.emit();
}
// updateSearch(value: string)
// {
//   // this.searchChange.emit(value);
//   this.search.set(value);
// }
}
