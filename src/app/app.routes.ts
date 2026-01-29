import { Routes } from '@angular/router';
import { Home } from './UI/home/home';
import { About } from './UI/about/about';
import { Service } from './UI/service/service';
import { Action } from './UI/action/action';
import { Other } from './UI/other/other';
import { Product } from './UI/product/product';
import { CloudService } from './UI/cloud-service/cloud-service';
import { CyberSecurityComponent } from './UI/cyber-security/cyber-security';
import { DataEngineeringComponent } from './UI/data-engineering/data-engineering';
import { DevopsComponent } from './UI/devops/devops';
import { GisComponent } from './UI/gis/gis';
import { Singleview } from './UI/singleview/singleview';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'service', component: Service },
  { path: 'action', component: Action },
  { path: 'other', component: Other },
  { path: 'product', component: Product },
  { path: 'cloud-service', component: CloudService },
  { path: 'cyber-security', component: CyberSecurityComponent },
  { path: 'data-engineering', component: DataEngineeringComponent },
  { path: 'devops', component: DevopsComponent },
  { path: 'gis', component: GisComponent },
  { path:'singleview-list/:titleid',component: Singleview }
];
