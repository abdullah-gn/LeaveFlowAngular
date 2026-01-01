import type { CreateUpdateLeaveBalanceDto, GetLeaveBalanceListDto, LeaveBalanceDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LeaveBalanceService {
  apiName = 'Default';
  

  create = (input: CreateUpdateLeaveBalanceDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveBalanceDto>({
      method: 'POST',
      url: '/api/app/leave-balance',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/leave-balance/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveBalanceDto>({
      method: 'GET',
      url: `/api/app/leave-balance/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (input: GetLeaveBalanceListDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LeaveBalanceDto>>({
      method: 'GET',
      url: '/api/app/leave-balance',
      params: { userId: input.userId, leaveTypeId: input.leaveTypeId, year: input.year, sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  getMyBalances = (year?: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveBalanceDto[]>({
      method: 'GET',
      url: '/api/app/leave-balance/my-balances',
      params: { year },
    },
    { apiName: this.apiName,...config });
  

  initializeBalancesForUser = (userId: string, year: number, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'POST',
      url: `/api/app/leave-balance/initialize-balances-for-user/${userId}`,
      params: { year },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateLeaveBalanceDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveBalanceDto>({
      method: 'PUT',
      url: `/api/app/leave-balance/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
