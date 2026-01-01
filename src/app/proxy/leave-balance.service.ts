import { Injectable } from '@angular/core';
import { RestService } from '@abp/ng.core';
import { Observable } from 'rxjs';
import { PagedResultDto } from './leave-type.service';

export interface LeaveBalanceDto {
  id: string;
  userId: string;
  userName: string;
  leaveTypeId: string;
  leaveTypeName: string;
  year: number;
  totalDays: number;
  usedDays: number;
  remainingDays: number;
  creationTime?: Date;
}

export interface CreateUpdateLeaveBalanceDto {
  userId: string;
  leaveTypeId: string;
  year: number;
  totalDays: number;
}

export interface GetLeaveBalanceListDto {
  userId?: string;
  leaveTypeId?: string;
  year?: number;
  sorting?: string;
  skipCount?: number;
  maxResultCount?: number;
}

@Injectable({
  providedIn: 'root',
})
export class LeaveBalanceService {
  apiName = 'Default';

  constructor(private restService: RestService) {}

  getList(input: GetLeaveBalanceListDto): Observable<PagedResultDto<LeaveBalanceDto>> {
    return this.restService.request<void, PagedResultDto<LeaveBalanceDto>>(
      {
        method: 'GET',
        url: '/api/app/leave-balance',
        params: {
          userId: input.userId,
          leaveTypeId: input.leaveTypeId,
          year: input.year,
          sorting: input.sorting,
          skipCount: input.skipCount,
          maxResultCount: input.maxResultCount,
        },
      },
      { apiName: this.apiName }
    );
  }

  get(id: string): Observable<LeaveBalanceDto> {
    return this.restService.request<void, LeaveBalanceDto>(
      {
        method: 'GET',
        url: `/api/app/leave-balance/${id}`,
      },
      { apiName: this.apiName }
    );
  }

  create(input: CreateUpdateLeaveBalanceDto): Observable<LeaveBalanceDto> {
    return this.restService.request<CreateUpdateLeaveBalanceDto, LeaveBalanceDto>(
      {
        method: 'POST',
        url: '/api/app/leave-balance',
        body: input,
      },
      { apiName: this.apiName }
    );
  }

  update(id: string, input: CreateUpdateLeaveBalanceDto): Observable<LeaveBalanceDto> {
    return this.restService.request<CreateUpdateLeaveBalanceDto, LeaveBalanceDto>(
      {
        method: 'PUT',
        url: `/api/app/leave-balance/${id}`,
        body: input,
      },
      { apiName: this.apiName }
    );
  }

  delete(id: string): Observable<void> {
    return this.restService.request<void, void>(
      {
        method: 'DELETE',
        url: `/api/app/leave-balance/${id}`,
      },
      { apiName: this.apiName }
    );
  }

  getMyBalances(year?: number): Observable<LeaveBalanceDto[]> {
    return this.restService.request<void, LeaveBalanceDto[]>(
      {
        method: 'GET',
        url: '/api/app/leave-balance/my-balances',
        params: { year },
      },
      { apiName: this.apiName }
    );
  }

  initializeBalancesForUser(userId: string, year: number): Observable<void> {
    return this.restService.request<void, void>(
      {
        method: 'POST',
        url: `/api/app/leave-balance/initialize-balances-for-user/${userId}/${year}`,
      },
      { apiName: this.apiName }
    );
  }
}
