import type { CreateUpdateLeaveTypeDto, GetLeaveTypeListDto, LeaveTypeDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LeaveTypeService {
  apiName = 'Default';
  

  create = (input: CreateUpdateLeaveTypeDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveTypeDto>({
      method: 'POST',
      url: '/api/app/leave-type',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/leave-type/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveTypeDto>({
      method: 'GET',
      url: `/api/app/leave-type/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getActiveList = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveTypeDto[]>({
      method: 'GET',
      url: '/api/app/leave-type/active-list',
    },
    { apiName: this.apiName,...config });
  

  getList = (input: GetLeaveTypeListDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<LeaveTypeDto>>({
      method: 'GET',
      url: '/api/app/leave-type',
      params: { filter: input.filter, isActive: input.isActive, sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateLeaveTypeDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, LeaveTypeDto>({
      method: 'PUT',
      url: `/api/app/leave-type/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });

  constructor(private restService: RestService) {}
}
