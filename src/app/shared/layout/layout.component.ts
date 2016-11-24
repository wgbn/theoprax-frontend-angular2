import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  showSettings: boolean = false;

  constructor() { }

  ngOnInit() { }

  settingsClick() {
    this.showSettings = !this.showSettings;
  }

}
