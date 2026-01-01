import { Component, OnInit } from '@angular/core';
import {
  LeaveRequestService,
  LeaveRequestDto,
  LeaveRequestStatus,
  GetLeaveRequestListDto,
} from '../../proxy';
import { LeaveTypeService, LeaveTypeDto } from '../../proxy';

@Component({
  selector: 'app-leave-request-list',
  templateUrl: './leave-request-list.component.html',
  styleUrls: ['./leave-request-list.component.scss'],
})
export class LeaveRequestListComponent implements OnInit {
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
    private leaveTypeService: LeaveTypeService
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

    this.leaveRequestService.getList(input).subscribe(response => {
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
