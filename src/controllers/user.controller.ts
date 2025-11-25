import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { UserRepository } from "../repositories/user.repository";

const repo = new UserRepository();
const service = new UserService(repo);

export class UserController {
  static getAll(req: Request, res: Response) {
    return res.json(service.getAll());
  }

  static getById(req: Request, res: Response) {
    try {
      return res.json(service.getById(req.params.id));
    } catch (err: any) {
      return res.status(404).json({ error: err.message });
    }
  }

  static create(req: Request, res: Response) {
    try {
      const created = service.create(req.body);
      return res.status(201).json(created);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  static update(req: Request, res: Response) {
    try {
      const updated = service.update(req.params.id, req.body);
      return res.json(updated);
    } catch (err: any) {
      return res.status(400).json({ error: err.message });
    }
  }

  static delete(req: Request, res: Response) {
    try {
      service.delete(req.params.id);
      return res.status(204).send();
    } catch (err: any) {
      return res.status(404).json({ error: err.message });
    }
  }
}
