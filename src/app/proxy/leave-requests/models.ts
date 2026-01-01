import type { FullAuditedEntityDto, PagedAndSortedResultRequestDto } from '@abp/ng.core';
import type { LeaveRequestStatus } from './leave-request-status.enum';

export interface ApproveLeaveRequestDto {
  notes?: string;
}

export interface CreateLeaveRequestDto {
  leaveTypeId: string;
  startDate: string;
  endDate: string;
  reason: string;
}

export interface GetLeaveRequestListDto extends PagedAndSortedResultRequestDto {
  leaveTypeId?: string;
  requesterId?: string;
  status?: LeaveRequestStatus;
  startDateFrom?: string;
  startDateTo?: string;
}

export interface LeaveRequestDto extends FullAuditedEntityDto<string> {
  leaveTypeId?: string;
  leaveTypeName?: string;
  requesterId?: string;
  requesterName?: string;
  startDate?: string;
  endDate?: string;
  totalDays: number;
  status: LeaveRequestStatus;
  reason?: string;
  approverNotes?: string;
  approverId?: string;
  approverName?: string;
  decisionDate?: string;
}

export interface RejectLeaveRequestDto {
  notes: string;
}
