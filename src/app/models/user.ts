export class User {
  userId?: string;
  email: string;
  password: string;
  fullname: string;
  role: 'chef' | 'admin' | 'manager' | "";
  phone: string;
  createdAt?: Date;
  updatedAt?: Date;
  constructor(){
    this.userId = "";
    this.email = "";
    this.password = "";
    this.fullname = "";
    this.role = "";
    this.phone="+61";
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}
