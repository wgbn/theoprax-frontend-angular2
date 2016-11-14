import { Directive, ElementRef, Renderer, Input, OnInit } from '@angular/core';

@Directive({ selector: '[activeButton]' })
export class ActiveButtonDirective implements OnInit {

  @Input('activeButton') tema: string = 'raised';

  constructor(private el: ElementRef, private renderer: Renderer) { }

  ngOnInit() {
    console.log(this.tema);
    this.renderer.setElementClass(this.el.nativeElement, 'waves-effect', true);

    if (this.tema == 'raised') {
      this.renderer.setElementClass(this.el.nativeElement, 'active-button-raised', true);
      this.renderer.setElementClass(this.el.nativeElement, 'waves-light', true);
      this.renderer.setElementClass(this.el.nativeElement, 'btn', true);
      this.renderer.setElementClass(this.el.nativeElement, 'blue', true);
      this.renderer.setElementClass(this.el.nativeElement, 'text-lighten-4', true);
    }

    if (this.tema == 'flat') {
      this.renderer.setElementClass(this.el.nativeElement, 'active-button-flat', true);
      //this.renderer.setElementClass(this.el.nativeElement, 'waves-blue', true);
      this.renderer.setElementClass(this.el.nativeElement, 'btn-flat', true);
    }
  }

}
