type AudioListener = (isPlaying: boolean) => void;

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          height: string;
          width: string;
          videoId: string;
          playerVars: Record<string, number | string>;
          events: {
            onReady: (event: { target: YouTubePlayer }) => void;
            onStateChange: (event: { data: number }) => void;
            onAutoplayBlocked: () => void;
            onError: (event: { data: number }) => void;
          };
        }
      ) => YouTubePlayer;
      PlayerState: { ENDED: number; PLAYING: number; PAUSED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

let player: YouTubePlayer | null = null;
let isPlaying = false;
let playerReady = false;
let pendingStart = false;
let apiPromise: Promise<void> | null = null;
const listeners = new Set<AudioListener>();

function notify() {
  listeners.forEach((listener) => listener(isPlaying));
}

function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      resolve();
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = () => {
        script.remove();
        reject(new Error("Could not load the YouTube player API."));
      };
      document.body.appendChild(script);
    }
  });
  return apiPromise;
}

function createHiddenPlayer() {
  if (player || !window.YT?.Player) return;

  let host = document.getElementById("mangal-rang-player");
  if (!host) {
    host = document.createElement("div");
    host.id = "mangal-rang-player";
    host.style.position = "fixed";
    host.style.width = "1px";
    host.style.height = "1px";
    host.style.left = "-20px";
    host.style.bottom = "-20px";
    host.style.pointerEvents = "none";
    document.body.appendChild(host);
  }

  player = new window.YT.Player(host.id, {
    height: "1",
    width: "1",
    videoId: "uYNUNqeDjaY",
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      modestbranding: 1,
      playsinline: 1,
      rel: 0,
      playlist: "uYNUNqeDjaY",
    },
    events: {
      onReady: (event) => {
        playerReady = true;
        event.target.setVolume(70);
        if (pendingStart) {
          pendingStart = false;
          startAmbientAudio();
        }
      },
      onStateChange: (event) => {
        if (event.data === window.YT?.PlayerState.ENDED) {
          player?.playVideo();
        } else if (event.data === window.YT?.PlayerState.PLAYING) {
          isPlaying = true;
          notify();
        } else if (event.data === window.YT?.PlayerState.PAUSED) {
          isPlaying = false;
          notify();
        }
      },
      onAutoplayBlocked: () => {
        isPlaying = false;
        notify();
        console.warn("Background music was blocked by the browser. Tap the audio button to play.");
      },
      onError: (event) => {
        isPlaying = false;
        notify();
        console.error("YouTube background music failed:", event.data);
      },
    },
  });
}

export function prepareAmbientAudio() {
  if (player) return;
  void loadYouTubeApi().then(createHiddenPlayer).catch((error: unknown) => {
    apiPromise = null;
    pendingStart = false;
    console.error("Could not prepare background music:", error);
  });
}

export function startAmbientAudio() {
  if (isPlaying) return;
  if (!playerReady) {
    pendingStart = true;
    prepareAmbientAudio();
    return;
  }

  player?.playVideo();
}

export function stopAmbientAudio() {
  pendingStart = false;
  player?.pauseVideo();
  isPlaying = false;
  notify();
}

export function toggleAmbientAudio() {
  if (isPlaying) stopAmbientAudio();
  else startAmbientAudio();
}

export function subscribeAmbientAudio(listener: AudioListener) {
  listeners.add(listener);
  listener(isPlaying);
  return () => listeners.delete(listener);
}
