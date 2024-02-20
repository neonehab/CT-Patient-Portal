import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';

@Component({
  selector: 'app-edit-medication',
  templateUrl: './edit-medication.component.html',
  styleUrls: ['./edit-medication.component.scss'],
})
export class EditMedicationComponent implements OnInit {
  formValue!: UntypedFormGroup;
  constructor(private formbuilder: UntypedFormBuilder) {}

  ngOnInit(): void {
    this.formValue = this.formbuilder.group({
      currentmedication: [''],
      otcmedication: [''],
      herbsmineralandvitamin: [''],
      socialdrug: [''],
      pastprescribedmedication: [''],
      drugallergies: [''],
      reactionother: [''],
    });
  }
}
