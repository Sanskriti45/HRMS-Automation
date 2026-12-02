
export const invalidLoginData = [
  {
    id: 'AUTH-002',
    scenario: 'Login with invalid username',
    username: 'nonexistent-qa-user@example.invalid',
    password: process.env.ADMIN_PASSWORD!
  },
  {
    id: 'AUTH-003',
    scenario: 'Login with invalid password',
    username: process.env.ADMIN_USERNAME!,
    password: 'InvalidPassword987!'
  },
  {
    id: 'AUTH-004',
    scenario: 'Login with both credentials invalid',
    username: 'nonexistent-qa-user@example.invalid',
    password: 'InvalidPassword987!'
  }
];
