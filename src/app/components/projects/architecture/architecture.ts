import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';

export interface ArchNode {
  title: string;
  sub: string;
  items: string[];
}

export interface Architecture {
  /** The client (e.g. the mobile app). */
  client: ArchNode;
  /** Label on the client ⇄ server link. */
  clientLink: string;
  server: ArchNode;
  /** Services the server talks to, each with the label on its link. */
  services: (ArchNode & { link: string })[];
  requestFlow: string[];
  /** Further flows shown as timelines with notes (sync, deployment...). */
  sections?: { title: string; stages: string[]; notes: string[] }[];
}

/** System diagram + request flow + sync notes for an app project. */
@Component({
  selector: 'app-architecture',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './architecture.html',
  styleUrl: './architecture.scss',
})
export class ArchitectureView {
  readonly arch = input.required<Architecture>();
}
