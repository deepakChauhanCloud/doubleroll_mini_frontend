import { Howl, Howler } from "howler";
import ChipSound from "../sound/place-chip.mp3";
import WheelSound from "../sound/wheel-DoKR1MC7.mp3";
import BgMusic from "../sound/music_first_8s.4f9c6ce0.mp3";

let chipSound: Howl | null = null;
let wheelSound: Howl | null = null;
let bgMusic: Howl | null = null;
let sound = true;

export function loadSounds(): void {
  bgMusic = new Howl({
    src: [BgMusic],
    html5: false,
    volume: 0.1,
    loop: true,
  });

  chipSound = new Howl({
    src: [ChipSound],
    html5: false,
    volume: 0.5,
    loop: false,
    onloaderror: (error: any) => {
      console.error("Green Sound Load Error:", error);
    },
    onload: () => {},
    onplayerror: (error: any) => {
      console.error("Green Sound Play Error:", error);
    },
  });

  wheelSound = new Howl({
    src: [WheelSound],
    html5: false,
    volume: 1,
    loop: false,
    onloaderror: (error: any) => {
      console.error("Green Sound Load Error:", error);
    },
    onload: () => {},
    onplayerror: (error: any) => {
      console.error("Green Sound Play Error:", error);
    },
  });
}

export function playBgMusic(): void {
  if (bgMusic && !bgMusic.playing()) {
    bgMusic.play();
  }
}

export function pauseBgMusic(): void {
  if (bgMusic && bgMusic.playing()) {
    bgMusic.pause();
  }
}

export function playChipSound(): void {
  if (chipSound) {
    chipSound.volume(1.0); // Max volume
    chipSound.rate(1.5); // 1.5x speed, for example
    chipSound.play();
  }
}

export function pauseChipSound(): void {
  if (chipSound && chipSound.playing()) {
    chipSound.pause();
  }
}

export function playWheelSound(): void {
  if (!wheelSound) return;
  wheelSound.volume(0.5);
  wheelSound.play();
}

export function pauseWheelSound() {
  if (wheelSound && wheelSound.playing()) {
    wheelSound.pause();
  }
}

export function playSound(): void {
  if (sound) {
    chipSound?.mute(false);
  }
}

export function pauseSound(): void {
  chipSound?.mute(false);
}

export function setMuted(muted: boolean): void {
  Howler.mute(muted);
}

// Initialize sounds on import
loadSounds();
