import * as crypto from 'crypto';
import usersData from '../testdata/users.json';

export interface GeneratedUser {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
}

export function generateUniqueUser(prefix = 'qa'): GeneratedUser {
  const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
  const profile = usersData.defaultUserProfile;

  return {
    name: `${profile.firstName} ${profile.lastName}`,
    email: `${prefix}.${uniqueSuffix}@example.com`,
    password: `QaPass!${uniqueSuffix}`,
    title: profile.title as 'Mr' | 'Mrs',
    firstName: profile.firstName,
    lastName: profile.lastName,
    company: profile.company,
    address1: profile.address1,
    address2: profile.address2,
    country: profile.country,
    state: profile.state,
    city: profile.city,
    zipcode: profile.zipcode,
    mobileNumber: profile.mobileNumber,
    birthDay: profile.birthDay,
    birthMonth: profile.birthMonth,
    birthYear: profile.birthYear,
  };
}
