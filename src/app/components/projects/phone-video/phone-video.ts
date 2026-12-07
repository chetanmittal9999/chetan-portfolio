import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, inject, input } from '@angular/core';

/** A looping demo video, optionally inside a CSS phone frame. */
@Component({
  selector: 'app-phone-video',
  standalone: true,
  templateUrl: './phone-video.html',
  styleUrl: './phone-video.scss',
})
export class PhoneVideo {
  readonly src = input.required<string>();
  readonly poster = input<string>();
  readonly label = input('App demo video');
  /** Draw a CSS phone around the video. Off when the video has its own frame. */
  readonly framed = input(true);
  /** Playback speed, e.g. 0.75 to slow the video down. */
  readonly rate = input(1);

  applyRate(video: HTMLVideoElement): void {
    video.defaultPlaybackRate = this.rate();
    video.playbackRate = this.rate();
  }

  /** Autoplay unless the visitor asked for reduced motion. */
  readonly autoplay =
    isPlatformBrowser(inject(PLATFORM_ID)) &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
