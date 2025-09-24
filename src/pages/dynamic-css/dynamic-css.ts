import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-css',
  imports: [NgStyle, NgClass],
  templateUrl: './dynamic-css.html',
  styleUrl: './dynamic-css.css'
})
export class DynamicCss {
  fontSize = 14;
  fontColor = 'skyblue';
  framework = '';
  isDisabled = true;
  isBlinking = true;

  ngOnInit(): void {
    // toggle blinking on/off every 3 seconds
    setInterval(() => {
      this.isBlinking = !this.isBlinking;
    }, 300);
  };

  changeFrameWork(event: any) {
    this.framework = event.target.value;
  }


}
