
import { randomUUID } from 'node:crypto';

export function generateUserData() {
  const uniqueId = randomUUID().slice(0, 8);

  return {
    firstName: 'Automation',
    lastName: `Tester${uniqueId}`,
    email: `qa.automation.${uniqueId}@example.com`,
    contactNumber: '9866478953',
    gender: '1',
    dateOfBirth: '2000-12-25',

    secondaryContactNumber: '9800000001',
    emergencyContactName: 'Test Emergency Contact',
    emergencyContactNumber: '9800000002',
    maritalStatus: '2',

    password: 'QaTest@2026!',

    active: true,
    staff: true,
    superuser: false,
  };
}

export type UserData = ReturnType<typeof generateUserData>;
