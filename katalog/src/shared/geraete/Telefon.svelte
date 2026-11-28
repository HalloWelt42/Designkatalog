<script>
  // Telefon in Metalloptik als CSS: Seitentasten, Statusleiste und Kamerainsel; die Seite läuft unter der Statusleiste
  // in 382 x 779.
  /** @type {{ url: string, title: string, lazy?: boolean }} */
  let { url, title, lazy = false } = $props();
</script>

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
      <iframe src={url} {title} tabindex="-1" loading={lazy ? 'lazy' : 'eager'}></iframe>
    </div>
  </div>
</div>

<style>
  .handy {
    position: relative;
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
  .bild {
    position: relative;
    width: 382px;
    height: 826px;
    overflow: hidden;
    border-radius: 52px;
    background: #000;
  }
  iframe {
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
