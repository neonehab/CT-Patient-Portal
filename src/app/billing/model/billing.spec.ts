import { Billing } from './billing';

describe('Billing', () => {
  it('should create an instance', () => {
    expect(new Billing('1', 'Physician', 'Appointment', 100)).toBeTruthy();
  });
});
