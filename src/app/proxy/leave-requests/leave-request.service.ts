import type { ApproveLeaveRequestDto, CreateLeaveRequestDto, GetLeaveRequestListDto, LeaveRequestDto, RejectLeaveRequestDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LeaveRequestService {
  apiName = 'Default';
  

  approve = (id: string, input: ApproveLeaveRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveRequestDto>({
      method: 'POST',
      url: `/api/app/leave-request/${id}/approve`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  cancel = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveRequestDto>({
      method: 'POST',
      url: `/api/app/leave-request/${id}/cancel`,
    },
    { apiName: this.apiName,...config });
  

  create = (input: CreateLeaveRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveRequestDto>({
      method: 'POST',
      url: '/api/app/leave-request',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/leave-request/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveRequestDto>({
      method: 'GET',
      url: `/api/app/leave-request/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: GetLeaveRequestListDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LeaveRequestDto>>({
      method: 'GET',
      url: '/api/app/leave-request',
      params: { leaveTypeId: input.leaveTypeId, requesterId: input.requesterId, status: input.status, startDateFrom: input.startDateFrom, startDateTo: input.startDateTo, sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getMyRequests = (input: GetLeaveRequestListDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LeaveRequestDto>>({
      method: 'GET',
      url: '/api/app/leave-request/my-requests',
      params: { leaveTypeId: input.leaveTypeId, requesterId: input.requesterId, status: input.status, startDateFrom: input.startDateFrom, startDateTo: input.startDateTo, sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getPendingApprovals = (input: GetLeaveRequestListDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LeaveRequestDto>>({
      method: 'GET',
      url: '/api/app/leave-request/pending-approvals',
      params: { leaveTypeId: input.leaveTypeId, requesterId: input.requesterId, status: input.status, startDateFrom: input.startDateFrom, startDateTo: input.startDateTo, sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  reject = (id: string, input: RejectLeaveRequestDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveRequestDto>({
      method: 'POST',
      url: `/api/app/leave-request/${id}/reject`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
