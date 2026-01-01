import type { FullAuditedEntityDto, PagedAndSortedResultRequestDto } from '@abp/ng.core';

export interface CreateUpdateLeaveTypeDto {
  name: string;
  description?: string;
  defaultDays: number;
  isPaid: boolean;
  isActive: boolean;
}

export interface GetLeaveTypeListDto extends PagedAndSortedResultRequestDto {
  filter?: string;
  isActive?: boolean;
}

export interface LeaveTypeDto extends FullAuditedEntityDto<string> {
  name?: string;
  description?: string;
  defaultDays: number;
  isPaid: boolean;
  isActive: boolean;
}
