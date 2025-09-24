import { NgFor, NgIf, NgSwitch } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [NgFor, NgSwitch, NgIf, FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css'
})
export class ControlFlow {
  name = '';
  framework = "";
  isLoggedIn = false;
  frameworks = ["Angular", "React", "Vue", "Laravel"];
}
