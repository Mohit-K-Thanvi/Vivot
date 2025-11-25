import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  mood: string = 'mood-medium';
  energyPercent = 60;

  itinerary = [
    "09:00 — Breakfast",
    "11:00 — Mountain Hike",
    "15:00 — Explore Town",
    "19:00 — Dinner"
  ];

  applyMood(mood: string) {
    const root = document.documentElement;

    root.classList.remove(
      'mood-high',
      'mood-medium',
      'mood-low',
      'mood-stress',
      'mood-excited'
    );

    root.classList.add(mood);

    this.mood = mood;

    if (mood === 'mood-high') this.energyPercent = 90;
    else if (mood === 'mood-low') this.energyPercent = 30;
    else if (mood === 'mood-stress') this.energyPercent = 20;
    else this.energyPercent = 60;
  }
}
