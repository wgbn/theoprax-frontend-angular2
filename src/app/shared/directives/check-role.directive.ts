import { Directive, ElementRef, Input, Renderer } from '@angular/core';

import { UtilsService } from '../utils.service';

@Directive({
  selector: '[checkRole]'
})
export class CheckRoleDirective {

  @Input('checkRole') roles: string;

  constructor(el: ElementRef, renderer: Renderer) {
    let liberado: boolean = false;
    
    setTimeout(() => {
      let roles = this.roles.split(',');

      roles.forEach( r => liberado = liberado || UtilsService.checkAccessRole(r) );

      if (!liberado)
        renderer.setElementStyle(el.nativeElement, 'display', 'none');
    }, 50);
  }

}
