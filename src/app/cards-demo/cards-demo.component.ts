import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatCardModule} from '@angular/material/card'
import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-cards-demo',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './cards-demo.component.html',
  styleUrls: ['./cards-demo.component.css']
})
export class CardsDemoComponent {

}
