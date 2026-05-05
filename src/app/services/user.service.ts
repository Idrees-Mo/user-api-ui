// services/user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  private api = 'http://localhost:5190/api/users';

  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get<User[]>(this.api);
  }

  addUser(name: string) {
    return this.http.post<User>(this.api, { name });
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

  // get user by id, update user, etc. can be added here as needed
  getUserById(id: number) {
    return this.http.get<User>(`${this.api}/${id}`);
  }

  updateUser(id: number, name: string) {
    return this.http.put(`${this.api}/${id}`, { name });
  }
}
