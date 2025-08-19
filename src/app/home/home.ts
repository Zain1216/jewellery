import { Component } from '@angular/core';
import { Carousal } from '../carousal/carousal';
import { Card } from '../card/card';

@Component({
  selector: 'app-home',
  imports: [Carousal, Card],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
