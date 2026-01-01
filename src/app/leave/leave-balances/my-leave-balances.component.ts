import { Component, OnInit } from '@angular/core';
import { LeaveBalanceService, LeaveBalanceDto } from '../../proxy';

@Component({
  selector: 'app-my-leave-balances',
  templateUrl: './my-leave-balances.component.html',
  styleUrls: ['./my-leave-balances.component.scss'],
})
export class MyLeaveBalancesComponent implements OnInit {
  balances: LeaveBalanceDto[] = [];
  selectedYear: number;
  years: number[] = [];
  isLoading = false;

  constructor(private leaveBalanceService: LeaveBalanceService) {
    const currentYear = new Date().getFullYear();
    this.selectedYear = currentYear;

    // Generate year options (current year - 2 to current year + 1)
    for (let y = currentYear - 2; y <= currentYear + 1; y++) {
      this.years.push(y);
    }
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.leaveBalanceService.getMyBalances(this.selectedYear).subscribe({
      next: balances => {
        this.balances = balances;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  onYearChange(): void {
    this.loadData();
  }

  getProgressPercentage(balance: LeaveBalanceDto): number {
    if (balance.totalDays === 0) return 0;
    return (balance.usedDays / balance.totalDays) * 100;
  }

  getProgressClass(balance: LeaveBalanceDto): string {
    const percentage = this.getProgressPercentage(balance);
    if (percentage >= 90) return 'bg-danger';
    if (percentage >= 70) return 'bg-warning';
    return 'bg-success';
  }
}
