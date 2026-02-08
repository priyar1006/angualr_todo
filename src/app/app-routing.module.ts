import { Routes } from "@angular/router";
import { ButtonsDemoComponent } from "./buttons-demo/buttons-demo.component";
import { FormInputsComponent } from "./form-inputs/form-inputs.component";
import { CardsDemoComponent } from "./cards-demo/cards-demo.component";
import { SnackbarDemoComponent } from "./snackbar-demo/snackbar-demo.component";

export const routes: Routes =[
  {path: '', redirectTo:'/buttons',pathMatch:'full'},
  {path: 'buttons', component: ButtonsDemoComponent},
  {path: 'form-inputs', component:FormInputsComponent},
  {path: 'cards', component:CardsDemoComponent},
  {path: 'snackbar', component: SnackbarDemoComponent}
];