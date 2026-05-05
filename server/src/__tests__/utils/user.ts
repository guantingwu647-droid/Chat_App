import { LoginUserType } from '#users/schema/login.js';
import { CreateUserType } from '#users/schema/register.js';
import { faker } from '@faker-js/faker';

export const createRegisterInfo = (override?: Partial<CreateUserType>) => ({
    username: faker.person.firstName(),
    email: faker.internet.email(),
    password: 'Password123?',
    ...override,
});

export const createLoginInfo = (override?: Partial<LoginUserType>) => ({
    email: faker.internet.email(),
    password: 'Password123?',
    ...override,
});
