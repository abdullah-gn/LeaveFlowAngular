import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { LeaveRoutingModule } from './leave-routing.module';

// Leave Types
import { LeaveTypeListComponent } from './leave-types/leave-type-list.component';

// Leave Requests
import { LeaveRequestListComponent } from './leave-requests/leave-request-list.component';
import { MyLeaveRequestsComponent } from './leave-requests/my-leave-requests.component';
import { PendingApprovalsComponent } from './leave-requests/pending-approvals.component';
import { CreateLeaveRequestComponent } from './leave-requests/create-leave-request.component';

// Leave Balances
import { MyLeaveBalancesComponent } from './leave-balances/my-leave-balances.component';

@NgModule({
  declarations: [
    LeaveTypeListComponent,
    LeaveRequestListComponent,
    MyLeaveRequestsComponent,
    PendingApprovalsComponent,
    CreateLeaveRequestComponent,
    MyLeaveBalancesComponent,
  ],
  imports: [
    SharedModule,
    LeaveRoutingModule,
  ],
})
export class LeaveModule {}
