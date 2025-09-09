export class Person {
  public readonly firstName: string;
  public readonly lastName: string;
  public readonly email: string;
  public readonly age: number;

  public constructor(firstName: string, lastName: string, email: string, age: number) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.age = age;
  }
}
