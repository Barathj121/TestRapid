import { primaryKey } from '@mswjs/data';
import { faker } from '@faker-js/faker';

export const EmployeeModel = {
  id: primaryKey(() => faker.datatype.uuid()),
  /**
   * Method for generating an employee first name using faker
   *
   * @returns an Employee first name string
   */
  firstName: () => faker.name.firstName(),
  /**
   * Method for generating an employee last name using faker
   *
   * @returns an Employee last name string
   */
  lastName: () => faker.name.lastName(),
  /**
   * Method for generating an employee age using faker
   *
   * @returns an Employee age number
   */
  age: () => faker.datatype.number({ min: 18, max: 69 }),
  /**
   * Method for generating an employee email using faker
   *
   * @returns an Employee email string
   */
  email: () => faker.internet.email(),
  /**
   * Method for generating an employee phone number using faker
   *
   * @returns an Employee phone number string
   */
  phone: () => faker.phone.number('+7 (###) ###-##-##'),
  /**
   * Method for generating an employee city using faker
   *
   * @returns an Employee city string
   */
  city: () => faker.address.cityName(),
  /**
   * Method for generating an employee company name using faker
   *
   * @returns an Employee company name string
   */
  company: () => faker.company.name(),
  /**
   * Method for generating employee information text using faker
   *
   * @returns an Employee information string
   */
  information: () => faker.lorem.words(10),
  /**
   * Method for generating employee status text using faker
   *
   * @returns an Employee information string
   */
  status: () => faker.helpers.arrayElement(['online', 'offline', 'unknown']),
};
