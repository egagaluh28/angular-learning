import { Component, OnInit } from '@angular/core';
import { ToastService } from './toast-service';
import {ReactButton as Button} from './button'

import { AppService } from 'src/app/shared/service/app.service';
import { TokenStorageService } from '../../core/services/token-storage.service';
import { restApiService } from '../../core/services/rest-api.service';
import { IMstProjectFlow } from 'src/types';

interface DashboardProjectState {
  project_id: number;
  project_name: string;
  flow_id: number;
  flow: string;
  state: string;
}

type GroupedProjectFlow = {
  project_id: number;
  project_name: string;
  flow_ids: Array<number>;
  state: Array<'Done' | 'Pending' | 'Progress' | undefined>;
};

type TActiveTab = 'summary' | 'progress';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})

/**
 * Ecommerce Component
 */
export class DashboardComponent implements OnInit {
  Button = Button

  loading = false;
  breadCrumbItems!: Array<{}>;
  data: any = [];
  dataProjectFlow: DashboardProjectState[] = [];
  dataMasterProjectFlow: IMstProjectFlow[] = [];
  projectFlowState: GroupedProjectFlow[] = [];

  activeTab: TActiveTab = 'summary';

  constructor(
    public toastService: ToastService,
    public service: AppService,
    private TokenStorageService: TokenStorageService,
    private restApiService: restApiService
  ) {
    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [{ label: 'Dashboards' }, { label: 'Dashboard', active: true }];

    if (sessionStorage.getItem('toast')) {
      this.toastService.show('Logged in Successfull.', {
        classname: 'bg-success text-center text-white',
        delay: 5000,
      });
      sessionStorage.removeItem('toast');
    }
  }

  ngOnInit(): void {
   
  }

 
}
