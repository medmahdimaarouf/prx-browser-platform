export class User {
  id: string;
  firstName: string;
  lastName: string;
  country: string;
  mobilePhone: string;
  email: string;

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
  constructor(other?: Partial<User>) {
    this.id = other?.id || '';
    this.firstName = other?.firstName || '';
    this.lastName = other?.lastName || '';
    this.country = other?.country || '';
    this.mobilePhone = other?.mobilePhone || '';
    this.email = other?.email || '';
  }


}
