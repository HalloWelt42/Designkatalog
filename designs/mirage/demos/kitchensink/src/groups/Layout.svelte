<script>
  import { Container, Grid, Col, Spacer, Stack, Divider, AspectRatio, Section } from '@designkatalog/mirage';
  import Specimen from '../Specimen.svelte';

  const box = 'rounded-lg bg-violet-400/30 px-3 py-2 text-center text-xs font-medium text-violet-900 ring-1 ring-violet-400/70 dark:text-violet-200';
</script>

<Specimen id="mirage/container">
  <div class="space-y-3 overflow-hidden">
    {#each [['default', 'mirage/container'], ['narrow', 'mirage/container-narrow'], ['prose', 'mirage/container-prose'], ['full', 'mirage/container-full']] as [size, id] (size)}
      <Container size={size} class="outline-1 outline-violet-400/40 outline-dashed">
        <div class={box}>{id} · size="{size}"</div>
      </Container>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/grid">
  <div class="space-y-4">
    <Grid cols={12} gap={2}>
      {#each Array(12) as _, i (i)}<Col span={1}><div class={box}>1</div></Col>{/each}
    </Grid>
    <Grid cols={12} gap={2}>
      <Col span={{ base: 12, md: 8 }}><div class={box}>span 12 / md 8</div></Col>
      <Col span={{ base: 12, md: 4 }}><div class={box}>span 12 / md 4</div></Col>
    </Grid>
    <Grid cols={{ base: 1, sm: 2, lg: 4 }} gap={4}>
      {#each Array(4) as _, i (i)}<div class={box}>cols 1 / sm 2 / lg 4</div>{/each}
    </Grid>
    <Grid cols={12} gap={2}>
      <Col span={4} start={5}><div class={box}>span 4 · start 5</div></Col>
    </Grid>
  </div>
</Specimen>

<Specimen id="mirage/grid-col">
  <Grid cols={6} gap={3}>
    <Col span={2}><div class={box}>span 2</div></Col>
    <Col span={3}><div class={box}>span 3</div></Col>
    <Col span={1}><div class={box}>1</div></Col>
  </Grid>
</Specimen>

<Specimen id="mirage/gutters">
  <div data-el="mirage/gutters" class="space-y-4">
    {#each [2, 4, 6, 8] as gap (gap)}
      <Grid cols={4} {gap}>
        {#each Array(4) as _, i (i)}<div class={box}>gap {gap}</div>{/each}
      </Grid>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/spacer">
  <div class="flex flex-wrap items-start gap-6">
    {#each [2, 4, 8, 16] as size (size)}
      <div class="flex flex-col items-center">
        <div class={box}>oben</div>
        <div class="bg-cyan-400/20"><Spacer {size} /></div>
        <div class={box}>Spacer {size}</div>
      </div>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/spacer-grow">
  <div class="flex items-center gap-2">
    <div class={box}>links</div>
    <Spacer grow />
    <div class={box}>rechts</div>
  </div>
</Specimen>

<Specimen id="mirage/stack-vertical">
  <Stack gap={3}>
    <div class={box}>Eins</div><div class={box}>Zwei</div><div class={box}>Drei</div>
  </Stack>
</Specimen>

<Specimen id="mirage/stack-horizontal">
  <Stack direction="horizontal" gap={3} align="center" wrap>
    <div class={box}>Eins</div><div class={box}>Zwei</div><div class={box}>Drei</div>
  </Stack>
</Specimen>

<Specimen id="mirage/divider">
  <div class="space-y-6 text-sm text-gray-700 dark:text-slate-300">
    <p>Text darüber</p>
    <Divider />
    <p>Text darunter</p>
  </div>
</Specimen>

<Specimen id="mirage/divider-label">
  <Divider label="oder" />
</Specimen>

<Specimen id="mirage/divider-vertical">
  <div class="flex items-center gap-4 text-sm text-gray-700 dark:text-slate-300">
    <span>Links</span><Divider orientation="vertical" /><span>Mitte</span><Divider orientation="vertical" /><span>Rechts</span>
  </div>
</Specimen>

<Specimen id="mirage/aspect-ratio">
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-5">
    {#each ['video', 'square', 'photo', 'portrait', 'wide'] as ratio (ratio)}
      <AspectRatio {ratio} class="rounded-xl bg-gradient-to-br from-violet-400/40 to-cyan-400/30 ring-1 ring-violet-400/50">
        <span class="absolute inset-0 grid place-items-center text-xs font-medium text-gray-800 dark:text-white">{ratio}</span>
      </AspectRatio>
    {/each}
  </div>
</Specimen>

<Specimen id="mirage/section">
  <div class="rounded-xl bg-white/50 ring-1 ring-zinc-200/80 dark:bg-slate-950/30 dark:ring-white/10">
    {#each [['sm', 'mt-16'], ['md', 'mt-20'], ['lg', 'mt-24']] as [space, cls] (space)}
      <Section {space} contained={false} class="border-t border-dashed border-violet-400/50">
        <div class={box}>space="{space}" · {cls}</div>
      </Section>
    {/each}
    <Section space="sm" last contained={false} class="border-t border-dashed border-violet-400/50">
      <div class={box}>last · pb-24</div>
    </Section>
  </div>
</Specimen>
