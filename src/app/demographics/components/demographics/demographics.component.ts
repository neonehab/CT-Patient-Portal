import { Component, OnInit } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
  NgForm,
  AbstractControl,
  FormGroupDirective,
} from '@angular/forms';
import { MatLegacySnackBar as MatSnackBar } from '@angular/material/legacy-snack-bar';
import { Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { AuthService } from 'src/app/user/services/auth.service';
import { Demographics } from '../../model/demographics';
import { DemographicsService } from '../../services/demographics.service';

@Component({
  selector: 'app-demographics',
  templateUrl: './demographics.component.html',
  styleUrls: ['./demographics.component.scss'],
})
export class DemographicsComponent implements OnInit {
  userData: any;
  isEdit: boolean = true;
  demographics: Demographics;

  errors: any = {};
  demoForm: UntypedFormGroup;
  firstname: string = '';
  lastname: string = '';
  isLoading: boolean = true;

  //dob validation
  maxDate: any;
  minDate: any;

  constructor(
    private formbuilder: UntypedFormBuilder,
    private demographicsService: DemographicsService,
    private router: Router,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {}
  createForm(demographics?: Demographics) {
    this.demoForm = this.formbuilder.group({
      firstname: new UntypedFormControl(demographics?.firstname || '', [
        Validators.required,
        Validators.minLength(5),
      ]),
      lastname: new UntypedFormControl(demographics?.lastname || '', [
        Validators.required,
        Validators.maxLength(15),
        Validators.pattern('^[a-zA-Z]+$'),
      ]),
      dob: new UntypedFormControl(demographics?.dob || '', [Validators.required]),
      gender: new UntypedFormControl(demographics?.gender || '', [
        Validators.required,
      ]),
      ethnicity: new UntypedFormControl(demographics?.ethnicity || '', [
        Validators.required,
      ]),
      education: new UntypedFormControl(demographics?.education || '', [
        Validators.required,
      ]),
      occupation: new UntypedFormControl(demographics?.occupation || '', [
        Validators.required,
      ]),
      address: new UntypedFormControl(demographics?.address || '', [
        Validators.required,
      ]),
      phone: new UntypedFormControl(demographics?.phone || '', [
        Validators.required,
        Validators.pattern('^[0-9]*$'),
        Validators.minLength(10),
        Validators.maxLength(10),
      ]),
      medical: new UntypedFormControl(demographics?.medical || '', [
        Validators.required,
      ]),
      familymedical: new UntypedFormControl(demographics?.familymedical || '', [
        Validators.required,
      ]),
      surgeries: new UntypedFormControl(demographics?.surgeries || '', [
        Validators.required,
      ]),
      insurance: new UntypedFormControl(demographics?.insurance || '', [
        Validators.required,
      ]),
    });
  }
  //demo form key fetch for error message
  getControl(key: string): AbstractControl | null {
    return this.demoForm.get(key);
  }

  //only number will be add
  keyPress(event: any) {
    const pattern = /[0-9\+\-\ ]/;
    let inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode != 8 && !pattern.test(inputChar)) {
      event.preventDefault();
      return false;
    }
    return true;
  }
  //demographics form submit after validation
  onSubmit(): void {
    // TODO: Use EventEmitter with form value
    //console.log(this.demoForm.value);
    if (this.demoForm.valid) {
      if (this.demographics) {
        this.demographicsService
          .updateDemography(this.demoForm.value, this.demographics.id)
          .subscribe(
            (res: any) => {
              this.demographics = { ...this.demoForm.value, id: res.id };
              this.isEdit = false;
              this.snackBar.open('Your data updated successfully.', 'cancel');
            },
            (err: any) => {
              console.log(JSON.stringify(err));
              this.errors = err.error;
            }
          );
      } else {
        this.demographicsService
          .saveDemography({ ...this.demoForm.value, id: this.userData.id })
          .subscribe(
            (res: any) => {
              this.demographics = { ...this.demoForm.value, id: res.id };
              this.isEdit = false;
              this.snackBar.open('Your data added successfully.', 'cancel');
            },
            (err: any) => {
              console.log(JSON.stringify(err));
              this.errors = err.error;
            }
          );
      }
    } else {
      this.demoForm.markAsTouched();
    }
  }

  ngOnInit(): void {
    this.userData = this.authService.getUserData();
    if (this.userData) {
      this.demographicsService
        .getDemography(this.userData.id)
        .pipe(
          finalize(() => {
            this.isLoading = false;
            if (!this.demoForm) {
              this.createForm();
            }
          })
        )
        .subscribe(
          (res) => {
            this.demographics = res;
            if (this.demographics) {
              this.isEdit = false;
            }
            this.createForm(this.demographics);
          },
          (err) => {
            // console.log("no data")
            this.createForm();
          }
        );
    }
    this.maxDate = new Date();
    this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);
    this.minDate = new Date();
    this.minDate.setFullYear(this.minDate.getFullYear() - 200);
  }

  // editData() {
  //   this.demographicsService
  //     .putDemography(this.demographics.id)
  //     .subscribe((res) => {
  //       console.log(res);
  //     });
  // }

  delete() {
    this.demographicsService
      .deleteDemography(this.demographics.id)
      .subscribe((res) => {
        this.demographics = null;
        this.isEdit = true;
        this.demoForm.reset();
      });
  }
}
