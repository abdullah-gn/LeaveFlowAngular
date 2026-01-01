import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ConfirmationService, Confirmation } from '@abp/ng.theme.shared';
import { LeaveTypeService, LeaveTypeDto, CreateUpdateLeaveTypeDto } from '../../proxy';

@Component({
  selector: 'app-leave-type-list',
  templateUrl: './leave-type-list.component.html',
  styleUrls: ['./leave-type-list.component.scss'],
})
export class LeaveTypeListComponent implements OnInit {
  leaveTypes: LeaveTypeDto[] = [];
  totalCount = 0;
  page = 1;
  pageSize = 10;
  filter = '';
  isActiveFilter: boolean | undefined;

  form: FormGroup;
  selectedLeaveType: LeaveTypeDto | null = null;
  isModalOpen = false;

  constructor(
    private leaveTypeService: LeaveTypeService,
    private fb: FormBuilder,
    private confirmation: ConfirmationService,
    private modalService: NgbModal
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.maxLength(500)]],
      defaultDays: [21, [Validators.required, Validators.min(1), Validators.max(365)]],
      isPaid: [true],
      isActive: [true],
    });
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.leaveTypeService
      .getList({
        filter: this.filter,
        isActive: this.isActiveFilter,
        skipCount: (this.page - 1) * this.pageSize,
        maxResultCount: this.pageSize,
      })
      .subscribe(response => {
        this.leaveTypes = response.items;
        this.totalCount = response.totalCount;
      });
  }

  onPageChange(): void {
    this.loadData();
  }

  onSearch(): void {
    this.page = 1;
    this.loadData();
  }

  clearFilters(): void {
    this.filter = '';
    this.isActiveFilter = undefined;
    this.page = 1;
    this.loadData();
  }

  openModal(content: any, leaveType?: LeaveTypeDto): void {
    this.selectedLeaveType = leaveType || null;

    if (leaveType) {
      this.form.patchValue({
        name: leaveType.name,
        description: leaveType.description,
        defaultDays: leaveType.defaultDays,
        isPaid: leaveType.isPaid,
        isActive: leaveType.isActive,
      });
    } else {
      this.form.reset({
        name: '',
        description: '',
        defaultDays: 21,
        isPaid: true,
        isActive: true,
      });
    }

    this.modalService.open(content, { size: 'lg', centered: true });
  }

  save(modal: any): void {
    if (this.form.invalid) {
      return;
    }

    const data: CreateUpdateLeaveTypeDto = this.form.value;

    if (this.selectedLeaveType) {
      this.leaveTypeService.update(this.selectedLeaveType.id, data).subscribe(() => {
        modal.close();
        this.loadData();
      });
    } else {
      this.leaveTypeService.create(data).subscribe(() => {
        modal.close();
        this.loadData();
      });
    }
  }

  delete(leaveType: LeaveTypeDto): void {
    this.confirmation
      .warn('::AreYouSureToDelete', '::AreYouSure', { messageLocalizationParams: [leaveType.name] })
      .subscribe(status => {
        if (status === Confirmation.Status.confirm) {
          this.leaveTypeService.delete(leaveType.id).subscribe(() => {
            this.loadData();
          });
        }
      });
  }
}
