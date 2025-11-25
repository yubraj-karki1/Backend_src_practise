import { CreateUserDTO } from "../dtos/book.dto";
import { IUserRepository } from "../repositories/user.repository";

export class UserService {
  constructor(private readonly userRepo: IUserRepository) {}            
  getAll() {
    return this.userRepo.findAll();
  } 
  getById(id: string) {
    const user = this.userRepo.findById(id);
    if (!user) throw new Error("User not found");
    return user;
  }
    create(data: CreateUserDTO) {
    if (!data.id || !data.username || !data.email || !data.name) {
      throw new Error("Required fields missing");
    }
    if (this.userRepo.findById(data.id)) {
      throw new Error("User ID already exists");
    }   
    if (this.userRepo.findByEmail(data.email)) {
      throw new Error("Email already exists");
    }
    if (this.userRepo.findByUsername(data.username)) {
      throw new Error("Username already exists");
    }   
    return this.userRepo.create(data);
  } 

    update(id: string, data: CreateUserDTO) {
    const existing = this.userRepo.findById(id);
    if (!existing) throw new Error("User not found");   
    if (this.userRepo.findByEmail(data.email) && data.email !== existing.email) {
        throw new Error("Email already exists");
    }   
    if (this.userRepo.findByUsername(data.username) && data.username !== existing.username) {   
        throw new Error("Username already exists");
    }
    return this.userRepo.update(id, { ...existing, ...data });
    }
    delete(id: string) {
    const existing = this.userRepo.findById(id);
    if
    (!existing) throw new Error("User not found");
        
    this.userRepo.delete(id);
  } 
}
