import { Injectable } from '@angular/core';
import { RestService } from '@abp/ng.core';
import { Observable } from 'rxjs';
import { PagedResultDto } from './leave-type.service';

export enum LeaveRequestStatus {
  Pending = 0,
  Approved = 1,
  Rejected = 2,
  Cancelled = 3,
}

export interface LeaveRequestDto {
  id: string;
  leaveTypeId: string;
  leaveTypeName: string;
  requesterId: string;
  requesterName: string;
  startDate: Date;
  endDate: Date;
  totalDays: number;
  status: LeaveRequestStatus;
  reason: string;
  approverNotes?: string;
  approverId?: string;
  approverName?: string;
  decisionDate?: Date;
  creationTime?: Date;
}

export interface CreateLeaveRequestDto {
  leaveTypeId: string;
  startDate: Date;
  endDate: Date;
  reason: string;
}

export interface ApproveLeaveRequestDto {
  notes?: string;
}

export interface RejectLeaveRequestDto {
  notes: string;
}

export interface GetLeaveRequestListDto {
  leaveTypeId?: string;
  requesterId?: string;
  status?: LeaveRequestStatus;
  startDateFrom?: Date;
  startDateTo?: Date;
  sorting?: string;
  skipCount?: number;
  maxResultCount?: number;
}

@Injectable({
  providedIn: 'root',
})
export class LeaveRequestService {
  apiName = 'Default';

  constructor(private restService: RestService) {}

  getList(input: GetLeaveRequestListDto): Observable<PagedResultDto<LeaveRequestDto>> {
    return this.restService.request<void, PagedResultDto<LeaveRequestDto>>(
      {
        method: 'GET',
        url: '/api/app/leave-request',
        params: {
          leaveTypeId: input.leaveTypeId,
          requesterId: input.requesterId,
          status: input.status,
          startDateFrom: input.startDateFrom,
          startDateTo: input.startDateTo,
          sorting: input.sorting,
          skipCount: input.skipCount,
          maxResultCount: input.maxResultCount,
        },
      },
      { apiName: this.apiName }
    );
  }

  get(id: string): Observable<LeaveRequestDto> {
    return this.restService.request<void, LeaveRequestDto>(
      {
        method: 'GET',
        url: `/api/app/leave-request/${id}`,
      },
      { apiName: this.apiName }
    );
  }

  create(input: CreateLeaveRequestDto): Observable<LeaveRequestDto> {
    return this.restService.request<CreateLeaveRequestDto, LeaveRequestDto>(
      {
        method: 'POST',
        url: '/api/app/leave-request',
        body: input,
      },
      { apiName: this.apiName }
    );
  }

  approve(id: string, input: ApproveLeaveRequestDto): Observable<LeaveRequestDto> {
    return this.restService.request<ApproveLeaveRequestDto, LeaveRequestDto>(
      {
        method: 'POST',
        url: `/api/app/leave-request/${id}/approve`,
        body: input,
      },
      { apiName: this.apiName }
    );
  }

  reject(id: string, input: RejectLeaveRequestDto): Observable<LeaveRequestDto> {
    return this.restService.request<RejectLeaveRequestDto, LeaveRequestDto>(
      {
        method: 'POST',
        url: `/api/app/leave-request/${id}/reject`,
        body: input,
      },
      { apiName: this.apiName }
    );
  }

  cancel(id: string): Observable<LeaveRequestDto> {
    return this.restService.request<void, LeaveRequestDto>(
      {
        method: 'POST',
        url: `/api/app/leave-request/${id}/cancel`,
      },
      { apiName: this.apiName }
    );
  }

  delete(id: string): Observable<void> {
    return this.restService.request<void, void>(
      {
        method: 'DELETE',
        url: `/api/app/leave-request/${id}`,
      },
      { apiName: this.apiName }
    );
  }

  getMyRequests(input: GetLeaveRequestListDto): Observable<PagedResultDto<LeaveRequestDto>> {
    return this.restService.request<void, PagedResultDto<LeaveRequestDto>>(
      {
        method: 'GET',
        url: '/api/app/leave-request/my-requests',
        params: {
          leaveTypeId: input.leaveTypeId,
          status: input.status,
          startDateFrom: input.startDateFrom,
          startDateTo: input.startDateTo,
          sorting: input.sorting,
          skipCount: input.skipCount,
          maxResultCount: input.maxResultCount,
        },
      },
      { apiName: this.apiName }
    );
  }

  getPendingApprovals(input: GetLeaveRequestListDto): Observable<PagedResultDto<LeaveRequestDto>> {
    return this.restService.request<void, PagedResultDto<LeaveRequestDto>>(
      {
        method: 'GET',
        url: '/api/app/leave-request/pending-approvals',
        params: {
          leaveTypeId: input.leaveTypeId,
          startDateFrom: input.startDateFrom,
          startDateTo: input.startDateTo,
          sorting: input.sorting,
          skipCount: input.skipCount,
          maxResultCount: input.maxResultCount,
        },
      },
      { apiName: this.apiName }
    );
  }
}
