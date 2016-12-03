import { Directive, ElementRef, Input, Renderer } from '@angular/core';

import { UtilsService } from '../utils.service';

@Directive({
  selector: '[checkCreate]'
})
export class CheckCreateDirective {

  @Input('checkCreate') roles: string;

  constructor(el: ElementRef, renderer: Renderer) {
    let liberado: boolean = false;
    
    setTimeout(() => {
      let roles = this.roles.split(',');

      roles.forEach( r => liberado = liberado || UtilsService.checkCreateRole(r) );

      if (!liberado)
        renderer.setElementStyle(el.nativeElement, 'display', 'none');
    }, 50);
  }

}
