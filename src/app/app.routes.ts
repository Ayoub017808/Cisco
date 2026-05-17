import {Routes} from '@angular/router';
import { HomeComponent } from './home.component';
import { DevicesComponent } from './devices.component';
import { ExercisesComponent } from './exercises.component';
import { SimulatorComponent } from './simulator.component';
import { GlossaryComponent } from './glossary.component';
import { CollaborationComponent } from './collaboration.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'devices', component: DevicesComponent },
  { path: 'exercises', component: ExercisesComponent },
  { path: 'simulator', component: SimulatorComponent },
  { path: 'glossary', component: GlossaryComponent },
  { path: 'collaboration', component: CollaborationComponent }
];
