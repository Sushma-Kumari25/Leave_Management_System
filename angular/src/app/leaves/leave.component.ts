import {
  Component,
  Injector,
  ChangeDetectorRef,
  OnInit
} from '@angular/core';

import { BsModalService } from 'ngx-bootstrap/modal';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { LazyLoadEvent } from 'primeng/api';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';
import { AppComponentBase } from '../../shared/app-component-base';
import { appModuleAnimation } from '../../shared/animations/routerTransition';
import {
  LeaveDto,
  LeaveServiceProxy
} from '../../shared/service-proxies/service-proxies';

import { CreateLeaveComponent } from './create-leave/create-leave.component';
import { EditLeaveComponent } from './edit-leave/edit-leave.component';

@Component({
  selector: 'app-leave',
  templateUrl: './leave.component.html',
  styleUrls: ['./leave.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
     LocalizePipe  ,
    

  ]
})
export class LeaveComponent extends AppComponentBase implements OnInit {

  leaves: LeaveDto[] = [];
  keyword = '';

  constructor(
    injector: Injector,
    private _leaveService: LeaveServiceProxy,
    private _modalService: BsModalService,
    private cd: ChangeDetectorRef
  ) {
    super(injector);
  }

  ngOnInit(): void {
    this.getAllLeaves();
  }

  // ✔ FIXED METHOD (supports LazyLoadEvent)
  list(event?: LazyLoadEvent): void {
    this.getAllLeaves();
  }

  getAllLeaves(): void {

    this._leaveService.getAll().subscribe(result => {

      this.leaves = result;

      this.cd.detectChanges();
    });
  }

  createLeave(): void {

    const modalRef = this._modalService.show(CreateLeaveComponent, {
      class: 'modal-lg'
    });

    modalRef.content?.onSave.subscribe(() => {
      this.getAllLeaves();
    });
  }

  editLeave(leave: LeaveDto): void {

    const modalRef = this._modalService.show(EditLeaveComponent, {
      class: 'modal-lg',
      initialState: { id: leave.id }
    });

    modalRef.content?.onSave.subscribe(() => {
      this.getAllLeaves();
    });
  }

  delete(leave: LeaveDto): void {

    abp.message.confirm(
      'Delete Leave?',
      undefined,
      (result: boolean) => {

        if (result) {

          this._leaveService.delete(leave.id).subscribe(() => {

            abp.notify.success('Deleted Successfully');

            this.getAllLeaves();
          });
        }
      }
    );
  }
}