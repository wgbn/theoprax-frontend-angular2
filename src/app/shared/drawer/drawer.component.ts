import { Component, OnInit, OnChanges, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-drawer',
  templateUrl: './drawer.component.html',
  styleUrls: ['./drawer.component.scss']
})
export class DrawerComponent implements OnInit, OnChanges {

  @Input() showDrawer: boolean = false;
  @Input() width: string;
  @Input() title: string;

  @Output() drawerResult: EventEmitter<boolean> = new EventEmitter<boolean>();

  right: string;

  constructor() { }

  ngOnInit() { }

  ngOnChanges() {
    this.right = this.showDrawer ? "0" : "-"+this.width;
  }

  drawerClick() {
    this.drawerResult.emit(!this.showDrawer);
  }

}
