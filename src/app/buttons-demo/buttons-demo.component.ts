import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule } from '@angular/material/icon'

@Component({
  selector: 'app-button-demo',
  standalone: true,
  templateUrl: './buttons-demo.component.html',
  styleUrls: ['./buttons-demo.component.css'],
  imports: [
    CommonModule, 
    MatButtonModule,
    MatIconModule
  ]
})
export class ButtonsDemoComponent {

}