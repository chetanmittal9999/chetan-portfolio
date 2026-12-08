import { Component, ElementRef, input, signal, viewChild } from '@angular/core';

/** Download links for a mobile app. */
export interface AppDownloads {
  apk?: string;
  apkSize?: string;
  ipa?: string;
  ipaSize?: string;
}

/** "Get the app" cards (Android + iPhone) with the free iPhone install guide. */
@Component({
  selector: 'app-install',
  standalone: true,
  templateUrl: './install.html',
  styleUrl: './install.scss',
})
export class InstallOptions {
  readonly app = input.required<AppDownloads>();
  readonly name = input.required<string>();

  readonly guideOpen = signal(false);
  private readonly guide = viewChild<ElementRef<HTMLDetailsElement>>('guide');

  readonly needs = ['iPhone · iOS 16.4+', 'Mac or Windows PC', 'USB cable', 'Apple ID (free works)'];

  readonly notes = [
    {
      icon: 'timer',
      title: 'Reinstall every 7 days',
      text: "Apple's limit for free Apple IDs. Connect the iPhone and repeat step 2. Your data is kept.",
    },
    {
      icon: 'apps',
      title: 'Up to 3 sideloaded apps',
      text: 'A free Apple ID can keep 3 sideloaded apps at a time.',
    },
    {
      icon: 'verified_user',
      title: 'Permissions',
      text: 'Camera, photos, microphone and speech recognition are used only to scan ingredients and add items by voice.',
    },
  ];

  readonly fixes = [
    { problem: '"Untrusted Developer"', fix: 'Do step 3.1: trust your Apple ID in VPN & Device Management.' },
    {
      problem: "App doesn't open / Developer Mode missing",
      fix: 'Install once with Sideloadly; the Developer Mode option appears after that.',
    },
    {
      problem: "Sideloadly can't see the iPhone",
      fix: 'Unlock the iPhone, tap Trust and try another cable. On Windows, reinstall iTunes from apple.com.',
    },
    { problem: '"Maximum number of apps"', fix: 'Delete another sideloaded app, then try again.' },
  ];

  openGuide(): void {
    this.guideOpen.set(true);
    const el = this.guide()?.nativeElement;
    if (el) {
      el.open = true;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  onToggle(event: Event): void {
    this.guideOpen.set((event.target as HTMLDetailsElement).open);
  }
}
