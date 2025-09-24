import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  name = '';
  age = 26;
  framework = '';
  city = 'sangli';
  imgUrl = "https://via.placeholder.com/150";
  isDisabled = true;
  counter = 0;
  isLoggedIn = true;
  frameworks = ["Angular", "React", "Vue", "Laravel", "Flask"];

  constructor() {
    setTimeout(() => {
      this.isDisabled = !this.isDisabled;
      this.counter = this.counter + 1;
    }, 1000);
  }

  changeName(name: string) {
    this.name = name;
  };
  changeFrameWork(event: any) {
    this.framework = event.target.value;
  }

}
