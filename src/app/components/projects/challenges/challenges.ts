import { Component, input } from '@angular/core';

export interface Challenge {
  title: string;
  challenge: string;
  solution: string;
  takeaway?: string;
}

/** Collapsible "Challenges & how I solved them" list for a project. */
@Component({
  selector: 'app-challenges',
  standalone: true,
  templateUrl: './challenges.html',
  styleUrl: './challenges.scss',
})
export class ChallengesView {
  readonly items = input.required<Challenge[]>();
}
