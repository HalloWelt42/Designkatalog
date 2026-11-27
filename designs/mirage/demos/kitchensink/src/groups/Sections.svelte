<script>
  import { AnnouncementBar, FeatureMarquee } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const features = [
    { icon: 'bell', label: 'Mitteilungen' },
    { icon: 'flashlight', label: 'Taschenlampe' },
    { icon: 'lock', label: 'Sicherer Speicher' },
    { icon: 'location', label: 'Standort' },
    { icon: 'share', label: 'Teilen' },
    { icon: 'gallery', label: 'Galerie' },
    { icon: 'camera', label: 'Kamera' },
    { icon: 'fingerprint', label: 'Biometrie' },
    { icon: 'dialog', label: 'Dialoge' },
    { icon: 'link', label: 'Direktlinks' },
    { icon: 'haptic', label: 'Vibration' },
    { icon: 'microphone', label: 'Mikrofon' },
  ];
</script>

<Specimen id="mirage/announcement-bar" bleed>
  <AnnouncementBar href="#" chip="Code per Mail holen">
    <b>Winteraktion:</b> bis zu <b>50 % Rabatt</b> auf Jahrespläne
  </AnnouncementBar>
</Specimen>

<Specimen id="mirage/feature-marquee-vertical">
  <div class="flex justify-center">
    <FeatureMarquee items={features} orientation="vertical" class="w-56" />
  </div>
</Specimen>

<Specimen id="mirage/feature-marquee-horizontal">
  <FeatureMarquee items={features} orientation="horizontal" />
</Specimen>
