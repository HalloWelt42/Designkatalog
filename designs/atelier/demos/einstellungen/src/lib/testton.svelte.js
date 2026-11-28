// Testton der Einstellung Ton: spielt vier Sekunden der gemeinsamen Musikdemo (tonFuer('musik')) mit der gewählten
// Lautstärke und Balance. Balance über den Tonweg des Browsers (Panorama), sonst ohne. Lässt sich der Ton nicht
// spielen, nennt fehler den Grund im Klartext.
import { tonFuer } from '@designkatalog/demo-content/ton';

const DAUER_MS = 4000;

class Testton {
  laeuft = $state(false);
  fehler = $state('');
  /** @type {HTMLAudioElement | null} */
  #audio = null;
  /** @type {{ ctx: AudioContext, pan: StereoPannerNode } | null} */
  #weg = null;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  #ende;

  /** @param {{ lautstaerke: number, balance: number, stumm: boolean }} einstellung */
  spiele({ lautstaerke, balance, stumm }) {
    const ton = tonFuer('musik');
    if (!ton) {
      this.fehler = 'Für diese Seite ist keine Musikdemo hinterlegt.';
      return;
    }
    if (stumm) {
      this.fehler = 'Der Ton ist ausgeschaltet: erst Ton aus abschalten.';
      return;
    }
    this.halt();
    const a = (this.#audio ??= new Audio(ton.url));
    if (!this.#weg) {
      try {
        const ctx = new AudioContext();
        const pan = ctx.createStereoPanner();
        ctx.createMediaElementSource(a).connect(pan).connect(ctx.destination);
        this.#weg = { ctx, pan };
      } catch {
        this.#weg = null;
      }
    }
    this.stelle({ lautstaerke, balance });
    a.currentTime = 60;
    this.fehler = '';
    this.laeuft = true;
    this.#weg?.ctx.resume();
    a.play().then(
      () => (this.#ende = setTimeout(() => this.halt(), DAUER_MS)),
      () => {
        this.laeuft = false;
        this.fehler = 'Der Browser hat den Ton nicht freigegeben.';
      },
    );
  }

  /** Lautstärke und Balance während des Testtons nachführen @param {{ lautstaerke: number, balance: number }} e */
  stelle({ lautstaerke, balance }) {
    if (this.#audio) this.#audio.volume = Math.max(0, Math.min(1, lautstaerke / 100));
    if (this.#weg) this.#weg.pan.pan.value = balance / 50;
  }

  halt() {
    clearTimeout(this.#ende);
    this.#audio?.pause();
    this.laeuft = false;
  }
}

export const testton = new Testton();
