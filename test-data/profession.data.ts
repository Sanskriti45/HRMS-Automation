
export const professionData = [
  {
    name: 'Project Manager',
    description: 'Oversees construction projects and budgets.',
    minimumSalary: '60000',
    maximumSalary: '120000',
  },
  {
    name: 'Civil Engineer',
    description: 'Manages construction design and engineering.',
    minimumSalary: '40000',
    maximumSalary: '80000',
  },
  {
    name: 'Site Supervisor',
    description: 'Supervises daily construction site activities.',
    minimumSalary: '30000',
    maximumSalary: '55000',
  },
  {
    name: 'Electrician',
    description: 'Handles electrical installations and maintenance.',
    minimumSalary: '25000',
    maximumSalary: '45000',
  },
  {
    name: 'Mason',
    description: 'Performs brickwork and masonry activities.',
    minimumSalary: '20000',
    maximumSalary: '35000',
  },
  {
    name: 'General Labourer',
    description: 'Supports general construction activities.',
    minimumSalary: '18000',
    maximumSalary: '30000',
  },
  {
    name: 'Accountant',
    description: 'Manages financial records and expenses.',
    minimumSalary: '30000',
    maximumSalary: '60000',
  },
  {
    name: 'HR Officer',
    description: 'Manages employee records and HR operations.',
    minimumSalary: '30000',
    maximumSalary: '55000',
  },
];

export type ProfessionData = typeof professionData[number];

export function generateProfessionData(
  profession: ProfessionData
): ProfessionData {
  return { ...profession };
}
