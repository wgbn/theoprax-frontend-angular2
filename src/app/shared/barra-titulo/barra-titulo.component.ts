import { Component, OnInit, Input } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-barra-titulo',
  templateUrl: './barra-titulo.component.html',
  styleUrls: ['./barra-titulo.component.scss']
})
export class BarraTituloComponent implements OnInit {

  @Input() title: string;

  constructor(private location: Location) { }

  ngOnInit() { }

  return() {
    this.location.back();
  }

}
