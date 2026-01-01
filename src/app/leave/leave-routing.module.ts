import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard, PermissionGuard } from '@abp/ng.core';

import { LeaveTypeListComponent } from './leave-types/leave-type-list.component';
import { LeaveRequestListComponent } from './leave-requests/leave-request-list.component';
import { MyLeaveRequestsComponent } from './leave-requests/my-leave-requests.component';
import { PendingApprovalsComponent } from './leave-requests/pending-approvals.component';
import { CreateLeaveRequestComponent } from './leave-requests/create-leave-request.component';
import { MyLeaveBalancesComponent } from './leave-balances/my-leave-balances.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'my-requests',
    pathMatch: 'full',
  },
  {
    path: 'leave-types',
    component: LeaveTypeListComponent,
    canActivate: [AuthGuard, PermissionGuard],
    data: {
      requiredPolicy: 'LeaveFlow.LeaveTypes',
    },
  },
  {
    path: 'all-requests',
    component: LeaveRequestListComponent,
    canActivate: [AuthGuard, PermissionGuard],
    data: {
      requiredPolicy: 'LeaveFlow.LeaveRequests',
    },
  },
  {
    path: 'my-requests',
    component: MyLeaveRequestsComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'create-request',
    component: CreateLeaveRequestComponent,
    canActivate: [AuthGuard, PermissionGuard],
    data: {
      requiredPolicy: 'LeaveFlow.LeaveRequests.Create',
    },
  },
  {
    path: 'pending-approvals',
    component: PendingApprovalsComponent,
    canActivate: [AuthGuard, PermissionGuard],
    data: {
      requiredPolicy: 'LeaveFlow.LeaveRequests.Approve',
    },
  },
  {
    path: 'my-balances',
    component: MyLeaveBalancesComponent,
    canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LeaveRoutingModule {}
