import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user/user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss'],
})
export class UserList {
  users: User[] = [];
  newName = '';

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((data) => {
      this.users = data;
    });
  }

  addUser() {
    if (!this.newName) return;

    this.userService.addUser(this.newName).subscribe(() => {
      this.newName = '';
      this.loadUsers();
    });
  }
}
