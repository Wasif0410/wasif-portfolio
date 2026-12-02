"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useSyncExternalStore } from "react";
import { getSoundEnabled, getSoundEnabledOnServer, setSoundEnabled, subscribeSound } from "@/lib/comic-sfx";

// Opt-in switch for the comic section-transition sound effects. Off by default;
// the click that turns it on is the gesture that lets the browser play audio.
export function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, getSoundEnabled, getSoundEnabledOnServer);

  return (
    <button
      type="button"
      title={on ? "Sound effects: on" : "Sound effects: off"}
      aria-label="Sound effects"
      aria-pressed={on}
      className="toon-icon-btn sfx-toggle inline-flex"
      onClick={() => setSoundEnabled(!on)}
    >
      {on ? (
        <Volume2 aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.2} />
      ) : (
        <VolumeX aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.2} />
      )}
    </button>
  );
}
