import type { FullAuditedEntityDto, PagedAndSortedResultRequestDto } from '@abp/ng.core';

export interface CreateUpdateLeaveBalanceDto {
  userId: string;
  leaveTypeId: string;
  year: number;
  totalDays: number;
}

export interface GetLeaveBalanceListDto extends PagedAndSortedResultRequestDto {
  userId?: string;
  leaveTypeId?: string;
  year?: number;
}

export interface LeaveBalanceDto extends FullAuditedEntityDto<string> {
  userId?: string;
  userName?: string;
  leaveTypeId?: string;
  leaveTypeName?: string;
  year: number;
  totalDays: number;
  usedDays: number;
  remainingDays: number;
}
