import { describe, expect, it } from 'vitest';
import { parseNutechEmail } from './auth';
import { parseScannedIdPayload } from './studentCard';

describe('student login', () => {
  it('reads batch, department and roll number', () => {
    expect(parseNutechEmail(' F25609038@nutech.edu.pk ')).toMatchObject({
      email: 'f25609038@nutech.edu.pk', batch: 'Batch 25', department: 'Cyber Security', rollNumber: '38',
    });
  });
  it('rejects other addresses', () => expect(parseNutechEmail('someone@gmail.com')).toBeNull());
});

describe('ID card scan', () => {
  it('reads name and ID', () => {
    expect(parseScannedIdPayload('NUTECH\nName: Test Student\nID: F25609038\nDepartment: Cyber Security')).toMatchObject({
      name: 'Test Student', rollNumber: 'f25609038', department: 'Cyber Security',
    });
  });
  it('rejects cards from elsewhere', () => expect(parseScannedIdPayload('Name: Test\nID: F25609038')).toBeNull());
});
