import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '@app/core/layout/header/header';
import { OrderTracker } from '@features/checkout/order-tracker/order-tracker';

@Component({
  imports: [RouterOutlet, Header, OrderTracker],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
