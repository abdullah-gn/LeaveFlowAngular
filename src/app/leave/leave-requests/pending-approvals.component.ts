import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToasterService } from '@abp/ng.theme.shared';
import {
  LeaveRequestService,
  LeaveRequestDto,
  LeaveRequestStatus,
  GetLeaveRequestListDto,
  ApproveLeaveRequestDto,
  RejectLeaveRequestDto,
} from '../../proxy';
import { LeaveTypeService, LeaveTypeDto } from '../../proxy';

@Component({
  selector: 'app-pending-approvals',
  templateUrl: './pending-approvals.component.html',
  styleUrls: ['./pending-approvals.component.scss'],
})
export class PendingApprovalsComponent implements OnInit {
  leaveRequests: LeaveRequestDto[] = [];
  leaveTypes: LeaveTypeDto[] = [];
  totalCount = 0;
  page = 1;
  pageSize = 10;

  selectedLeaveTypeId: string | undefined;
  selectedRequest: LeaveRequestDto | null = null;
  approverNotes = '';
  rejectNotes = '';

  LeaveRequestStatus = LeaveRequestStatus;

  constructor(
    private leaveRequestService: LeaveRequestService,
    private leaveTypeService: LeaveTypeService,
    private modalService: NgbModal,
    private toaster: ToasterService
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
      skipCount: (this.page - 1) * this.pageSize,
      maxResultCount: this.pageSize,
    };

    this.leaveRequestService.getPendingApprovals(input).subscribe(response => {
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

  openApproveModal(content: any, request: LeaveRequestDto): void {
    this.selectedRequest = request;
    this.approverNotes = '';
    this.modalService.open(content, { centered: true });
  }

  openRejectModal(content: any, request: LeaveRequestDto): void {
    this.selectedRequest = request;
    this.rejectNotes = '';
    this.modalService.open(content, { centered: true });
  }

  approve(modal: any): void {
    if (!this.selectedRequest) return;

    const input: ApproveLeaveRequestDto = {
      notes: this.approverNotes || undefined,
    };

    this.leaveRequestService.approve(this.selectedRequest.id, input).subscribe({
      next: () => {
        modal.close();
        this.toaster.success('Leave request approved successfully', 'Success');
        this.loadData();
      },
    });
  }

  reject(modal: any): void {
    if (!this.selectedRequest || !this.rejectNotes) return;

    const input: RejectLeaveRequestDto = {
      notes: this.rejectNotes,
    };

    this.leaveRequestService.reject(this.selectedRequest.id, input).subscribe({
      next: () => {
        modal.close();
        this.toaster.success('Leave request rejected', 'Success');
        this.loadData();
      },
    });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString();
  }
}
