import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-shell',
  imports: [Navbar, RouterOutlet],
  templateUrl: './app-shell.html',
})
export class AppShell {}
