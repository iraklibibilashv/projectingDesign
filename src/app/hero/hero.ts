import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  gridTemplate: any = [
    {
      name: 'Greece',
      image: '/greece.jpg',
      description: 'dasdsadsa adasdas dad sas ',
    },
    {
      name: 'Italy',
      image: '/italy.jpg',
      description: 'dasdsadsa adasdas dad sas ads das , dasdasdas d.a das dasd as dasd as',
    },
    {
      name: 'France',
      image: '/france.jpg',
      description: 'dasdsadsa adasdas dad sas ads dasda s',
    },
    {
      name: 'Faroe Islands',
      image: '/faroeislands.jpg',
      description: 'dasdsadsa adasdas dad sas ads dasda s',
    },
  ];

  onFilter() {}
}
