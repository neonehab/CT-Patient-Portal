import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatLegacyDialog as MatDialog } from '@angular/material/legacy-dialog';
import { MatLegacyTableDataSource as MatTableDataSource } from '@angular/material/legacy-table';
import { Router } from '@angular/router';
import { Billing } from '../../model/billing';
import { BillingService } from '../../service/billing.service';
import { PaymentMethodComponent } from '../payment-method/payment-method.component';

@Component({
  selector: 'app-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss'],
})
export class BillingComponent implements OnInit {
  displayedColumns: string[] = [
    'id',
    'appointment',
    'physician',
    'billingDate',
    'consultationFee',
    'paymentMethod',
    'status',
  ];
  billingDetails: Billing[] = [];
  dataSource = new MatTableDataSource<any>(this.billingDetails);
  error: any;

  constructor(
    private router: Router,
    public dialogRef: MatDialog,
    private billingService: BillingService
  ) {}

  printSection(sectionId: string): void {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) return;

    printWindow.document.write(
      `<!doctype html><html><head><title>Print</title>${Array.from(
        document.querySelectorAll('link[rel="stylesheet"], style')
      )
        .map((element) => element.outerHTML)
        .join('')}</head><body>${section.outerHTML}</body></html>`
    );
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  }

  ngOnInit(): void {
    this.billingService.getBillingData().subscribe(
      (res: any) => {
        console.log(res);
        this.billingDetails = res?.filter((x) => x.paymentMethod);
        this.dataSource.data = this.billingDetails;
      },
      (err: any) => {
        this.error = err.error;
      }
    );
  }

  goToPayment() {
    this.router.navigate(['/billing/billform']);
  }
}
