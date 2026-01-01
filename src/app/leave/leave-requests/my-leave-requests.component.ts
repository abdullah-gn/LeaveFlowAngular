import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ConfirmationService, Confirmation } from '@abp/ng.theme.shared';
import {
  LeaveRequestService,
  LeaveRequestDto,
  LeaveRequestStatus,
  GetLeaveRequestListDto,
} from '../../proxy';
import { LeaveTypeService, LeaveTypeDto } from '../../proxy';

@Component({
  selector: 'app-my-leave-requests',
  templateUrl: './my-leave-requests.component.html',
  styleUrls: ['./my-leave-requests.component.scss'],
})
export class MyLeaveRequestsComponent implements OnInit {
  leaveRequests: LeaveRequestDto[] = [];
  leaveTypes: LeaveTypeDto[] = [];
  totalCount = 0;
  page = 1;
  pageSize = 10;

  // Filters
  selectedLeaveTypeId: string | undefined;
  selectedStatus: LeaveRequestStatus | undefined;

  LeaveRequestStatus = LeaveRequestStatus;

  constructor(
    private leaveRequestService: LeaveRequestService,
    private leaveTypeService: LeaveTypeService,
    private confirmation: ConfirmationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadLeaveTypes();
    this.loadData();
  }

  loadLeaveTypes(): void {
    this.leaveTypeService.getActiveList().subscribe(types => {
      this.leaveTypes = types;
    });
  }

  loadData(): void {
    const input: GetLeaveRequestListDto = {
      leaveTypeId: this.selectedLeaveTypeId,
      status: this.selectedStatus,
      skipCount: (this.page - 1) * this.pageSize,
      maxResultCount: this.pageSize,
    };

    this.leaveRequestService.getMyRequests(input).subscribe(response => {
      this.leaveRequests = response.items;
      this.totalCount = response.totalCount;
    });
  }

  onPageChange(): void {
    this.loadData();
  }

  onFilterChange(): void {
    this.page = 1;
    this.loadData();
  }

  clearFilters(): void {
    this.selectedLeaveTypeId = undefined;
    this.selectedStatus = undefined;
    this.page = 1;
    this.loadData();
  }

  createNew(): void {
    this.router.navigate(['/leave/create-request']);
  }

  cancel(request: LeaveRequestDto): void {
    this.confirmation
      .warn('::AreYouSureToCancel', '::AreYouSure')
      .subscribe(status => {
        if (status === Confirmation.Status.confirm) {
          this.leaveRequestService.cancel(request.id).subscribe(() => {
            this.loadData();
          });
        }
      });
  }

  getStatusClass(status: LeaveRequestStatus): string {
    switch (status) {
      case LeaveRequestStatus.Pending:
        return 'bg-warning text-dark';
      case LeaveRequestStatus.Approved:
        return 'bg-success';
      case LeaveRequestStatus.Rejected:
        return 'bg-danger';
      case LeaveRequestStatus.Cancelled:
        return 'bg-secondary';
      default:
        return 'bg-light';
    }
  }

  getStatusText(status: LeaveRequestStatus): string {
    switch (status) {
      case LeaveRequestStatus.Pending:
        return 'Pending';
      case LeaveRequestStatus.Approved:
        return 'Approved';
      case LeaveRequestStatus.Rejected:
        return 'Rejected';
      case LeaveRequestStatus.Cancelled:
        return 'Cancelled';
      default:
        return 'Unknown';
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }
}
