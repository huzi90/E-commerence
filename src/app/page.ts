import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page',
  template: '<main><h1>{{ title }}</h1></main>',
})
export class Page {
  @Input() title = '';
}
