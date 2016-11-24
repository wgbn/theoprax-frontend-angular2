import { Directive, HostListener, Input } from '@angular/core';
import { Router } from '@angular/router';

@Directive({
  selector: '[noLink]'
})
export class NoLinkDirective {

  @Input('noLink') path: string;

  constructor(private router: Router) { }

  @HostListener('click', ['$event']) onClick(e: any) {
    event.preventDefault();
    event.stopPropagation();

    if (this.path)
      this.router.navigate([this.path]);
  }

}
