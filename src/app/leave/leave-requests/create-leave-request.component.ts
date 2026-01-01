import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToasterService } from '@abp/ng.theme.shared';
import { LeaveRequestService, CreateLeaveRequestDto } from '../../proxy';
import { LeaveTypeService, LeaveTypeDto } from '../../proxy';
import { LeaveBalanceService, LeaveBalanceDto } from '../../proxy';

@Component({
  selector: 'app-create-leave-request',
  templateUrl: './create-leave-request.component.html',
  styleUrls: ['./create-leave-request.component.scss'],
})
export class CreateLeaveRequestComponent implements OnInit {
  form: FormGroup;
  leaveTypes: LeaveTypeDto[] = [];
  myBalances: LeaveBalanceDto[] = [];
  selectedBalance: LeaveBalanceDto | null = null;
  calculatedDays = 0;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private leaveRequestService: LeaveRequestService,
    private leaveTypeService: LeaveTypeService,
    private leaveBalanceService: LeaveBalanceService,
    private router: Router,
    private toaster: ToasterService
  ) {
    this.form = this.fb.group({
      leaveTypeId: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['', [Validators.required, Validators.maxLength(500)]],
    });
  }

  ngOnInit(): void {
    this.loadLeaveTypes();
    this.loadMyBalances();

    // Watch for changes to calculate days
    this.form.get('startDate')?.valueChanges.subscribe(() => this.calculateDays());
    this.form.get('endDate')?.valueChanges.subscribe(() => this.calculateDays());
    this.form.get('leaveTypeId')?.valueChanges.subscribe(id => this.onLeaveTypeChange(id));
  }

  loadLeaveTypes(): void {
    this.leaveTypeService.getActiveList().subscribe(types => {
      this.leaveTypes = types;
    });
  }

  loadMyBalances(): void {
    this.leaveBalanceService.getMyBalances().subscribe(balances => {
      this.myBalances = balances;
    });
  }

  onLeaveTypeChange(leaveTypeId: string): void {
    this.selectedBalance = this.myBalances.find(b => b.leaveTypeId === leaveTypeId) || null;
  }

  calculateDays(): void {
    const startDate = this.form.get('startDate')?.value;
    const endDate = this.form.get('endDate')?.value;

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      this.calculatedDays = diffDays > 0 ? diffDays : 0;
    } else {
      this.calculatedDays = 0;
    }
  }

  submit(): void {
    if (this.form.invalid || this.isSubmitting) {
      return;
    }

    // Validate balance
    if (this.selectedBalance && this.calculatedDays > this.selectedBalance.remainingDays) {
      this.toaster.error('Insufficient leave balance', 'Error');
      return;
    }

    this.isSubmitting = true;

    const input: CreateLeaveRequestDto = {
      leaveTypeId: this.form.value.leaveTypeId,
      startDate: new Date(this.form.value.startDate),
      endDate: new Date(this.form.value.endDate),
      reason: this.form.value.reason,
    };

    this.leaveRequestService.create(input).subscribe({
      next: () => {
        this.toaster.success('Leave request created successfully', 'Success');
        this.router.navigate(['/leave/my-requests']);
      },
      error: () => {
        this.isSubmitting = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/leave/my-requests']);
  }

  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
