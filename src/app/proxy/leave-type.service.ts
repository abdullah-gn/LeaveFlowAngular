import { Injectable } from '@angular/core';
import { RestService, Rest } from '@abp/ng.core';
import { Observable } from 'rxjs';

export interface LeaveTypeDto {
  id: string;
  name: string;
  description?: string;
  defaultDays: number;
  isPaid: boolean;
  isActive: boolean;
  creationTime?: Date;
  lastModificationTime?: Date;
}

export interface CreateUpdateLeaveTypeDto {
  name: string;
  description?: string;
  defaultDays: number;
  isPaid: boolean;
  isActive: boolean;
}

export interface GetLeaveTypeListDto {
  filter?: string;
  isActive?: boolean;
  sorting?: string;
  skipCount?: number;
  maxResultCount?: number;
}

export interface PagedResultDto<T> {
  items: T[];
  totalCount: number;
}

@Injectable({
  providedIn: 'root',
})
export class LeaveTypeService {
  apiName = 'Default';

  constructor(private restService: RestService) {}

  getList(input: GetLeaveTypeListDto): Observable<PagedResultDto<LeaveTypeDto>> {
    return this.restService.request<void, PagedResultDto<LeaveTypeDto>>(
      {
        method: 'GET',
        url: '/api/app/leave-type',
        params: {
          filter: input.filter,
          isActive: input.isActive,
          sorting: input.sorting,
          skipCount: input.skipCount,
          maxResultCount: input.maxResultCount,
        },
      },
      { apiName: this.apiName }
    );
  }

  get(id: string): Observable<LeaveTypeDto> {
    return this.restService.request<void, LeaveTypeDto>(
      {
        method: 'GET',
        url: `/api/app/leave-type/${id}`,
      },
      { apiName: this.apiName }
    );
  }

  create(input: CreateUpdateLeaveTypeDto): Observable<LeaveTypeDto> {
    return this.restService.request<CreateUpdateLeaveTypeDto, LeaveTypeDto>(
      {
        method: 'POST',
        url: '/api/app/leave-type',
        body: input,
      },
      { apiName: this.apiName }
    );
  }

  update(id: string, input: CreateUpdateLeaveTypeDto): Observable<LeaveTypeDto> {
    return this.restService.request<CreateUpdateLeaveTypeDto, LeaveTypeDto>(
      {
        method: 'PUT',
        url: `/api/app/leave-type/${id}`,
        body: input,
      },
      { apiName: this.apiName }
    );
  }

  delete(id: string): Observable<void> {
    return this.restService.request<void, void>(
      {
        method: 'DELETE',
        url: `/api/app/leave-type/${id}`,
      },
      { apiName: this.apiName }
    );
  }

  getActiveList(): Observable<LeaveTypeDto[]> {
    return this.restService.request<void, LeaveTypeDto[]>(
      {
        method: 'GET',
        url: '/api/app/leave-type/active-list',
      },
      { apiName: this.apiName }
    );
  }
}
