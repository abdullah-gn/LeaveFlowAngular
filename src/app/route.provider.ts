import { RoutesService, eLayoutType } from '@abp/ng.core';
import { APP_INITIALIZER } from '@angular/core';

export const APP_ROUTE_PROVIDER = [
  { provide: APP_INITIALIZER, useFactory: configureRoutes, deps: [RoutesService], multi: true },
];

function configureRoutes(routesService: RoutesService) {
  return () => {
    routesService.add([
      {
        path: '/',
        name: '::Menu:Home',
        iconClass: 'fas fa-home',
        order: 1,
        layout: eLayoutType.application,
      },
      {
        path: '/leave',
        name: '::Menu:LeaveManagement',
        iconClass: 'fas fa-calendar-alt',
        order: 2,
        layout: eLayoutType.application,
      },
      {
        path: '/leave/my-balances',
        name: '::LeaveBalances',
        iconClass: 'fas fa-chart-pie',
        parentName: '::Menu:LeaveManagement',
        order: 1,
        layout: eLayoutType.application,
      },
      {
        path: '/leave/my-requests',
        name: '::Menu:MyLeaves',
        iconClass: 'fas fa-list',
        parentName: '::Menu:LeaveManagement',
        order: 2,
        layout: eLayoutType.application,
      },
      {
        path: '/leave/create-request',
        name: '::LeaveRequest:CreateNew',
        iconClass: 'fas fa-plus',
        parentName: '::Menu:LeaveManagement',
        order: 3,
        layout: eLayoutType.application,
        requiredPolicy: 'LeaveFlow.LeaveRequests.Create',
      },
      {
        path: '/leave/pending-approvals',
        name: '::Menu:PendingApprovals',
        iconClass: 'fas fa-clock',
        parentName: '::Menu:LeaveManagement',
        order: 4,
        layout: eLayoutType.application,
        requiredPolicy: 'LeaveFlow.LeaveRequests.Approve',
      },
      {
        path: '/leave/all-requests',
        name: '::LeaveRequests',
        iconClass: 'fas fa-clipboard-list',
        parentName: '::Menu:LeaveManagement',
        order: 5,
        layout: eLayoutType.application,
        requiredPolicy: 'LeaveFlow.LeaveRequests',
      },
      {
        path: '/leave/leave-types',
        name: '::Menu:LeaveTypes',
        iconClass: 'fas fa-tags',
        parentName: '::Menu:LeaveManagement',
        order: 6,
        layout: eLayoutType.application,
        requiredPolicy: 'LeaveFlow.LeaveTypes',
      },
    ]);
  };
}
