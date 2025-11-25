import { CreateUserDTO } from "../dtos/book.dto";

export interface IUserRepository {
  findAll(): any[];
  findById(id: string): any;
  findByEmail(email: string): any;
  findByUsername(username: string): any;
  create(user: CreateUserDTO): any;
  update(id: string, user: CreateUserDTO): any;
  delete(id: string): void;
}

export class UserRepository implements IUserRepository {
  private users: any[] = [
    { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
    { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
  ];

  findAll() {
    return this.users;
  }

  findById(id: string) {
    return this.users.find(u => u.id === id);
  }

  findByEmail(email: string) {
    return this.users.find(u => u.email === email);
  }

  findByUsername(username: string) {
    return this.users.find(u => u.username === username);
  }

  create(user: CreateUserDTO) {
    this.users.push(user);
    return user;
  }

  update(id: string, user: CreateUserDTO) {
    const index = this.users.findIndex(u => u.id === id);
    this.users[index] = user;
    return user;
  }

  delete(id: string) {
    const index = this.users.findIndex(u => u.id === id);
    this.users.splice(index, 1);
  }
}
