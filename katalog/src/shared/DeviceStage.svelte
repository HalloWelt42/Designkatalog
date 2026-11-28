<script>
  // Gerätebühne: Notebook und daneben versetzt das Telefon in Metalloptik, als CSS gezeichnet (Vorbild: Gerätebild der
  // Wetterwarte). In den Bildschirmen läuft die echte Seite des Designs als eingebettete, verkleinerte Ansicht, also immer
  // der aktuelle Stand, hell oder dunkel, ohne gebaute Bilder. Die Bühne hat feste Maße (2400 x 1250) und wird als Ganzes
  // auf die verfügbare Fläche skaliert, damit Geräte, Rahmen und Inhalt nie auseinanderlaufen oder abgeschnitten werden.

  /**
   * @type {{
   *   src: string,            // Adresse der Seite (ohne Parameter)
   *   theme?: 'light' | 'dark' | null, // erzwungenes Erscheinungsbild, sonst das des Katalogs
   *   title: string,
   *   lazy?: boolean,
   * }}
   */
  let { src, theme = null, title, lazy = false } = $props();

  const W = 2400;
  const H = 1250;
  // Bildschirme: Rechner 1440 x 900 auf 1524 x 952, Telefon 382 x 779 auf 382 x 779 (unter der Statusleiste)
  const DESK = { w: 1440, h: 900, scale: 1524 / 1440 };

  let boxW = $state(0);
  let boxH = $state(0);
  const scale = $derived(boxW && boxH ? Math.min(boxW / W, boxH / H) : 0);

  const url = $derived(`${src}?aufnahme${theme ? `&thema=${theme}` : ''}`);
</script>

<div class="fit" bind:clientWidth={boxW} bind:clientHeight={boxH}>
  {#if scale}
    <div class="buehne" style:width="{W}px" style:height="{H}px" style:transform="scale({scale})" aria-hidden="true">
      <span class="boden"></span>
      <div class="notebook">
        <div class="deckel">
          <div class="deckel-innen">
            <span class="kamera"></span>
            <div class="bild">
              <iframe
                src={url}
                title="{title} auf dem Rechner"
                tabindex="-1"
                loading={lazy ? 'lazy' : 'eager'}
                style:width="{DESK.w}px"
                style:height="{DESK.h}px"
                style:transform="scale({DESK.scale})"
              ></iframe>
            </div>
          </div>
        </div>
        <div class="unterteil"><span class="mulde"></span></div>
      </div>
      <div class="handy">
        <span class="knopf-seite" style="left:-4px; top:170px; height:34px"></span>
        <span class="knopf-seite" style="left:-4px; top:230px; height:64px"></span>
        <span class="knopf-seite" style="left:-4px; top:306px; height:64px"></span>
        <span class="knopf-seite" style="right:-4px; top:250px; height:100px"></span>
        <div class="handy-innen">
          <div class="bild">
            <div class="statusleiste">
              <span>9:41</span>
              <span class="rechts">
                <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                <svg viewBox="0 0 27 12"><rect x="0.5" y="0.5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="16" height="8" rx="1.6" /><rect x="25" y="4" width="1.6" height="4" rx=".8" opacity=".45" /></svg>
              </span>
            </div>
            <span class="insel"></span>
            <iframe src={url} title="{title} auf dem Telefon" tabindex="-1" loading={lazy ? 'lazy' : 'eager'}></iframe>
          </div>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  /* Fläche, auf die die Bühne passt; die Bühne steht mittig und wird nie beschnitten */
  .fit {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
  }
  .buehne {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    transform-origin: center;
  }
  .boden {
    position: absolute;
    left: 140px;
    top: 1110px;
    width: 2000px;
    height: 120px;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0));
    filter: blur(6px);
  }
  .notebook {
    position: absolute;
    left: 70px;
    top: 70px;
    width: 1820px;
  }
  .deckel {
    position: relative;
    margin: 0 auto;
    width: 1572px;
    padding: 4px;
    border-radius: 34px 34px 14px 14px;
    background: linear-gradient(160deg, #d4d8dd, #8f959d 45%, #c3c8ce);
    box-shadow: 0 40px 80px rgba(0, 0, 0, 0.35), 0 12px 24px rgba(0, 0, 0, 0.25);
  }
  .deckel-innen {
    position: relative;
    padding: 20px 20px 22px;
    border-radius: 30px 30px 10px 10px;
    background: #0a0c0f;
  }
  .kamera {
    position: absolute;
    top: 7px;
    left: 50%;
    width: 8px;
    height: 8px;
    margin-left: -4px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #3a4a5a, #050607);
  }
  .notebook .bild {
    position: relative;
    width: 1524px;
    height: 952px;
    overflow: hidden;
    border-radius: 6px;
    background: #0b0d12;
  }
  .notebook iframe {
    position: absolute;
    top: 0;
    left: 0;
    border: 0;
    transform-origin: top left;
  }
  .unterteil {
    position: relative;
    width: 1820px;
    height: 30px;
    margin-top: -2px;
    border-radius: 3px 3px 26px 26px / 3px 3px 16px 16px;
    background: linear-gradient(180deg, #eef0f3 0%, #c7ccd2 35%, #9aa0a8 75%, #6c727a 100%);
    box-shadow: 0 30px 50px rgba(0, 0, 0, 0.35);
  }
  .mulde {
    position: absolute;
    top: 0;
    left: 50%;
    width: 260px;
    height: 12px;
    margin-left: -130px;
    border-radius: 0 0 12px 12px;
    background: linear-gradient(180deg, #8e949c, #b7bcc2);
  }
  .handy {
    position: absolute;
    left: 1700px;
    top: 250px;
    width: 410px;
    padding: 14px;
    border-radius: 66px;
    background: linear-gradient(150deg, #a8adb4, #5d636b 40%, #8f959c 70%, #4a4f56);
    box-shadow: 0 50px 90px rgba(0, 0, 0, 0.45), 0 14px 28px rgba(0, 0, 0, 0.3);
  }
  .handy-innen {
    position: relative;
    overflow: hidden;
    border-radius: 54px;
    background: #000;
  }
  .handy .bild {
    position: relative;
    width: 382px;
    height: 826px;
    overflow: hidden;
    border-radius: 52px;
    background: #000;
  }
  .handy iframe {
    position: absolute;
    top: 47px;
    left: 0;
    width: 382px;
    height: 779px;
    border: 0;
  }
  .statusleiste {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 47px;
    padding: 6px 30px 0 40px;
    color: #fff;
    font: 600 17px/1 system-ui, sans-serif;
  }
  .statusleiste .rechts {
    display: flex;
    gap: 6px;
    align-items: center;
  }
  .statusleiste svg {
    height: 13px;
    fill: currentColor;
  }
  .insel {
    position: absolute;
    top: 12px;
    left: 50%;
    z-index: 3;
    width: 118px;
    height: 34px;
    margin-left: -59px;
    border-radius: 20px;
    background: #000;
  }
  .knopf-seite {
    position: absolute;
    width: 5px;
    border-radius: 3px;
    background: linear-gradient(90deg, #6d737b, #a3a8af);
  }
</style>
