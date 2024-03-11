// This file is required by karma.conf.js and loads recursively all the .spec and framework files

import 'zone.js/testing';
import { getTestBed } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting
} from '@angular/platform-browser-dynamic/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA, MatLegacyDialogRef as MatDialogRef } from '@angular/material/legacy-dialog';
import { MaterialModule } from './app/material.module';
import { DatePipe } from '@angular/common';

localStorage.setItem('auth-token', 'test-token');
localStorage.setItem(
  'user-data',
  JSON.stringify({
    id: 1,
    firstName: 'Test',
    lastName: 'Patient',
    role: 'Patient',
    email: 'test@example.com',
  }),
);

// First, initialize the Angular testing environment.
getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting(),
  { teardown: { destroyAfterEach: true }},
);

const configureTestingModule = TestBed.configureTestingModule;
TestBed.configureTestingModule = (moduleDef) => {
  moduleDef.imports = [
    ...(moduleDef.imports || []),
    HttpClientTestingModule,
    FormsModule,
    ReactiveFormsModule,
    RouterTestingModule,
    NoopAnimationsModule,
    MaterialModule,
  ];
  moduleDef.providers = [
    ...(moduleDef.providers || []),
    { provide: MatDialogRef, useValue: {} },
    { provide: MAT_DIALOG_DATA, useValue: {} },
    { provide: DatePipe, useValue: new DatePipe('en-US') },
  ];
  moduleDef.schemas = [...(moduleDef.schemas || []), NO_ERRORS_SCHEMA];
  return configureTestingModule(moduleDef);
};
