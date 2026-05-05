import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { User } from '../../models/user/user';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-detail.html',
  styleUrls: ['./user-detail.scss'],
})
export class UserDetail {
  userId: number | null = null;
  user: User | null = null;
  editName = '';
  loading = true;
  isEditing = false;
  saving = false;
  saveError = '';
  saveSuccess = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || Number.isNaN(id)) {
      this.loading = false;
      return;
    }

    this.userId = id;
    this.userService.getUserById(id).subscribe({
      next: (data) => {
        this.user = data;
        this.editName = data.name;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  startEdit() {
    if (!this.user) return;

    this.isEditing = true;
    this.editName = this.user.name;
    this.saveError = '';
    this.saveSuccess = '';
  }

  cancelEdit() {
    this.isEditing = false;
    this.saveError = '';
    this.saveSuccess = '';

    if (this.user) {
      this.editName = this.user.name;
    }
  }

  saveUser() {
    if (this.userId === null || this.saving) return;

    const name = this.editName.trim();

    if (!name) {
      this.saveError = 'Name cannot be empty.';
      this.saveSuccess = '';
      return;
    }

    this.saving = true;
    this.saveError = '';
    this.saveSuccess = '';

    this.userService.updateUser(this.userId, name).subscribe({
      next: () => {
        if (this.user) {
          this.user.name = name;
        }
        this.saveSuccess = 'User updated successfully.';
        this.isEditing = false;
        this.saving = false;
      },
      error: () => {
        this.saveError = 'Unable to update user right now.';
        this.saving = false;
      },
    });
  }
}
