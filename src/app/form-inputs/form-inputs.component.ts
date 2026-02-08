import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatInputModule} from '@angular/material/input';
import {MatRadioModule} from '@angular/material/radio';
import {MatSelectModule} from '@angular/material/select';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-form-inputs',
  standalone: true,
  imports: [CommonModule, MatInputModule ,MatRadioModule, MatSelectModule, FormsModule],
  templateUrl: './form-inputs.component.html',
  styleUrls: ['./form-inputs.component.css']
})
export class FormInputsComponent {
 firstName =''
 lastName = ''
 message = ''
 gender =''
 course = ''
}
