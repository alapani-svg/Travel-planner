import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonIcon, IonCard, IonButtons, IonCardContent, IonProgressBar, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trips',
  templateUrl: './trips.page.html',
  styleUrls: ['./trips.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonButton,
    IonButtons,
    IonCard,
    IonProgressBar,
    IonIcon,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCardContent,
    CommonModule,
    FormsModule,
  ],
})
export class TripsPage implements OnInit {
  trips = [
    {
      id: 1,
      name: 'Bali Escape',
      destination: 'Denpasar, Indonesia',
      dates: 'May 12 – May 19, 2026',
      activities: 3,
      completed: 2,
      spent: 1240,
      budget: 1800,
      progress: 0.65,
    },
    {
      id: 2,
      name: 'Alpine Retreat ',
      destination: 'Zermatt, Switzerland',
      dates: 'July 3 – July 10, 2026',
      activities: 5,
      completed: 1,
      spent: 890,
      budget: 3200,
      progress: 0.3,
    },
    {
      id: 3,
      name: 'Tokyo Discovery',
      destination: 'Tokyo, Japan',
      dates: 'Sep 2 – Sep 9, 2026',
      activities: 4,
      completed: 0,
      spent: 320,
      budget: 2500,
      progress: 0.1,
    },
  ];

  constructor(private router: Router) {}

  openTrip(id: number) {
    this.router.navigate(['/trips', id]);
  }

  goToCreateTrip() {
    this.router.navigate(['/trips/create']);
  }

  ngOnInit() {}
}
