import { CoreModule } from '@abp/ng.core';
import { NgbDropdownModule, NgbPaginationModule, NgbModalModule, NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { NgModule } from '@angular/core';
import { ThemeSharedModule } from '@abp/ng.theme.shared';
import { NgxValidateCoreModule } from '@ngx-validate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CoreModule,
    ThemeSharedModule,
    NgbDropdownModule,
    NgbPaginationModule,
    NgbModalModule,
    NgbDatepickerModule,
    NgxValidateCoreModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  exports: [
    CommonModule,
    CoreModule,
    ThemeSharedModule,
    NgbDropdownModule,
    NgbPaginationModule,
    NgbModalModule,
    NgbDatepickerModule,
    NgxValidateCoreModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: []
})
export class SharedModule {}
