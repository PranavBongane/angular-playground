
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { UserCard } from '../user-card/user-card';

@Component({
  selector: 'app-users',
  imports: [UserCard],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  users: any;
  http = inject(HttpClient);
  ngOnInit(): void {
    this.http.get("https://jsonplaceholder.typicode.com/users")
      .subscribe({
        next: (res) => {
          this.users = res;   // store response
          console.log("Users fetched:", res);
        },
        error: (err) => {
          console.error("Error fetching users:", err);
        }
      });
  }
}
