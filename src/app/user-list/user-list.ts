import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Role = 'admin' | 'moderator' | 'user';

interface User {
  username: string;
  email: string;
  phone?: string;
  birthdate?: string;
  role: Role;
  picture?: string;
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserList {
  searchTerm: string = '';

  users: User[] = [
    { username: "Ahmed", email: "ahmed@example.com", phone: "0100000001", birthdate: "1995-05-12", role: "admin", picture: "https://randomuser.me/api/portraits/men/32.jpg" },
    { username: "Sara", email: "sara@example.com", phone: "0100000002", birthdate: "1998-09-22", role: "user", picture: "https://randomuser.me/api/portraits/women/65.jpg" },
    { username: "Omar", email: "omar@example.com", phone: "0100000003", birthdate: "1992-03-18", role: "moderator", picture: "https://randomuser.me/api/portraits/men/41.jpg" },
    { username: "Nora", email: "nora@example.com", phone: "0100000004", birthdate: "2000-01-05", role: "user", picture: "https://randomuser.me/api/portraits/women/75.jpg" }
  ];

  get filteredUsers(): User[] {
    const key = this.searchTerm.trim().toLowerCase();
    if (!key) return this.users;
    return this.users.filter(u =>
      u.email.toLowerCase().includes(key) ||
      u.username.toLowerCase().includes(key)
    );
  }
}
