import { faker } from '@faker-js/faker';

/**
 * GBU Service Employee / CompanyDatabase example data
 */
export type CompanyEmployee = {
  id: string;
  address: string;
  age: number;
  dateOfJoining: string;
  designation: string;
  email: string;
  firstName: string;
  gender: string;
  image: string;
  interests: string;
  lastName: string;
  maritalStatus: string;
  salary: string;
  status: string;
  tenant_id: string;
};

/**
 * Generates a employee with sample data
 *
 * @param {string} employeeId - predefined employee id
 * @returns generated employee
 */
export const generateEmployee = (employeeId: string): CompanyEmployee => ({
  firstName: faker.name.firstName(),
  lastName: faker.name.lastName(),
  id: employeeId || faker.datatype.uuid(),
  address: faker.address.streetAddress(),
  age: +faker.commerce.price(18, 99, 0),
  dateOfJoining: '3333-11-11',
  designation: faker.name.jobTitle(),
  email: faker.internet.email(),
  gender: 'female',
  image: '',
  interests: faker.random.words(),
  maritalStatus: 'married',
  salary: faker.commerce.price(15000, 500000, 0),
  status: 'active',
  tenant_id: 'admintenant',
});
