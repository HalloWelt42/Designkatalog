<script>
  // Freistehender Bildschirm in Metalloptik als CSS, gebaut wie das Notebook: dünne Aluminiumschale mit sichtbarer
  // Seitenkante und feinem Lichtverlauf, schmaler, gleichmäßiger schwarzer Bildrand, dahinter ein breiter, flacher Bügel
  // aus Aluminium, unten eine flache Fußplatte mit Lichtkante vorne. Im Bild läuft die Seite in Monitorgröße
  // (1440 x 900), vergrößert auf 1568 x 980. Außenmaß 1610 x 1218 (szenen.js).
  /** @type {{ url: string, title: string, lazy?: boolean }} */
  let { url, title, lazy = false } = $props();

  const INHALT = { w: 1440, h: 900, scale: 1568 / 1440 };
</script>

<div class="monitor">
  <div class="schale">
    <div class="rand">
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
  <div class="buegel"></div>
  <div class="fuss">
    <span class="platte"></span>
    <span class="stirn"></span>
  </div>
</div>

<style>
  .monitor {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 1610px;
  }
  /* Schale: Aluminium wie der Notebookdeckel, feine Lichtkante innen, darunter die Seitenkante als leichte Tiefe */
  .schale {
    position: relative;
    z-index: 1;
    padding: 5px;
    border-radius: 24px;
    background: linear-gradient(160deg, #e2e5e9, #a3a9b0 38%, #8f959d 55%, #cdd1d6);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.75),
      inset 0 -1px 0 rgba(0, 0, 0, 0.25),
      0 40px 80px rgba(0, 0, 0, 0.35),
      0 12px 24px rgba(0, 0, 0, 0.25);
  }
  .schale::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: 24px;
    transform: translateY(9px);
    background: linear-gradient(90deg, #6c727a, #b9bec4 18%, #d8dbdf 50%, #b9bec4 82%, #6c727a);
  }
  .rand {
    padding: 16px;
    border-radius: 19px;
    background: #0a0c0f;
  }
  .bild {
    position: relative;
    width: 1568px;
    height: 980px;
    overflow: hidden;
    border-radius: 4px;
    background: #0b0d12;
  }
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    border: 0;
    transform-origin: top left;
  }
  /* Bügel: breit und flach, leichter Verlauf quer, oben der sanfte Schatten der Schale */
  .buegel {
    width: 360px;
    height: 150px;
    margin-top: 2px;
    border-radius: 0 0 4px 4px;
    background:
      linear-gradient(180deg, rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.12) 22%, rgba(0, 0, 0, 0) 45%),
      linear-gradient(90deg, #8f959d 0%, #c3c8ce 14%, #dfe2e6 50%, #c3c8ce 86%, #8f959d 100%);
    box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.35), inset -1px 0 0 rgba(0, 0, 0, 0.2);
  }
  /* Fußplatte: Oberseite leicht von oben gesehen, vorne die schmale Stirn mit Lichtkante */
  .fuss {
    position: relative;
    width: 760px;
    height: 44px;
  }
  .platte {
    position: absolute;
    inset: 0 0 12px;
    clip-path: polygon(7% 0, 93% 0, 100% 100%, 0 100%);
    background:
      radial-gradient(40% 120% at 50% 0%, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0)),
      linear-gradient(180deg, #c7ccd2, #e8eaed);
  }
  .stirn {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 12px;
    border-radius: 0 0 10px 10px / 0 0 8px 8px;
    background: linear-gradient(180deg, #f4f5f7 0, #f4f5f7 1px, #b7bcc2 2px, #8f959d 60%, #6c727a 100%);
    box-shadow: 0 22px 40px rgba(0, 0, 0, 0.3), 0 6px 12px rgba(0, 0, 0, 0.2);
  }
</style>
