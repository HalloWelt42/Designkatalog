<script>
  // Notebook in Metalloptik als CSS: Deckel mit schmalem schwarzem Rand und Kamera, flaches Unterteil mit Griffmulde.
  // Im Bildschirm läuft die Seite in Rechnergröße (1440 x 900), vergrößert auf 1524 x 952.
  /** @type {{ url: string, title: string, lazy?: boolean }} */
  let { url, title, lazy = false } = $props();

  const INHALT = { w: 1440, h: 900, scale: 1524 / 1440 };
</script>

<div class="notebook">
  <div class="deckel">
    <div class="deckel-innen">
      <span class="kamera"></span>
      <div class="bild">
        <iframe
          src={url}
          {title}
          tabindex="-1"
          loading={lazy ? 'lazy' : 'eager'}
          style:width="{INHALT.w}px"
          style:height="{INHALT.h}px"
          style:transform="scale({INHALT.scale})"
        ></iframe>
      </div>
    </div>
  </div>
  <div class="unterteil"><span class="mulde"></span></div>
</div>

<style>
  .notebook {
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
  .bild {
    position: relative;
    width: 1524px;
    height: 952px;
    overflow: hidden;
    border-radius: 6px;
    background: #0b0d12;
  }
  iframe {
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
</style>
