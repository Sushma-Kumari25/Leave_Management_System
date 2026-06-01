import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

 import { SharedModule } from '../../shared/shared.module';; 

import { LeaveRoutingModule } from './leave-routing.module';

import { LeaveComponent } from './leave.component';
import { CreateLeaveComponent } from './create-leave/create-leave.component';
import { EditLeaveComponent } from './edit-leave/edit-leave.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    LeaveRoutingModule,

    LeaveComponent,
    CreateLeaveComponent,
    EditLeaveComponent
  ]
})
export class LeaveModule {}