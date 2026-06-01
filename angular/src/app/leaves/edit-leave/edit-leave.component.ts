import {
  Component,
  Injector,
  OnInit,
  EventEmitter,
  Output,
  ChangeDetectorRef
} from '@angular/core';

import { BsModalRef } from 'ngx-bootstrap/modal';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppComponentBase } from '../../../shared/app-component-base';

import {
  LeaveDto,
  LeaveServiceProxy,
  LeaveUpdateDto
} from '../../../shared/service-proxies/service-proxies';

import { AbpModalHeaderComponent } from '../../../shared/components/modal/abp-modal-header.component';
import { AbpValidationSummaryComponent } from '../../../shared/components/validation/abp-validation.summary.component';
import { AbpModalFooterComponent } from '../../../shared/components/modal/abp-modal-footer.component';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';

@Component({
  selector: 'app-edit-leave',
  templateUrl: './edit-leave.component.html',
  styleUrl: './edit-leave.component.css',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AbpModalHeaderComponent,
    AbpValidationSummaryComponent,
    AbpModalFooterComponent,
    LocalizePipe
  ]
})
export class EditLeaveComponent extends AppComponentBase implements OnInit {

  @Output() onSave = new EventEmitter<any>();

  saving = false;

  id!: number;

  leave: LeaveDto = new LeaveDto();

  constructor(
    injector: Injector,
    private _leaveService: LeaveServiceProxy,
    public bsModalRef: BsModalRef,
    private cd: ChangeDetectorRef
  ) {
    super(injector);
  }

  ngOnInit(): void {

    this._leaveService.getById(this.id).subscribe(result => {

      this.leave = result;

      this.cd.detectChanges();
    });
  }

  save(): void {

    if (!this.leave.employeeName || this.leave.employeeName.trim() === '') {
      this.notify.warn('Employee Name is required');
      return;
    }

    if (this.leave.endDate < this.leave.startDate) {
      this.notify.error('End Date cannot be earlier than Start Date');
      return;
    }

    this.saving = true;

    const input = new LeaveUpdateDto();
    input.init(this.leave);

    this._leaveService.update(input).subscribe(
      () => {

        this.notify.info(this.l('SavedSuccessfully'));

        this.bsModalRef.hide();

        this.onSave.emit();
      },
      (error) => {

        this.notify.error(error?.error?.error?.message || 'Something went wrong');

        this.saving = false;
        this.cd.detectChanges();
      }
    );
  }
}
