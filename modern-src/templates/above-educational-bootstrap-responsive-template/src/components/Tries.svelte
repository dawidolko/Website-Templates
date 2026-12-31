<script lang="ts">
  /* Three small exercises: grey text, a crowded form and a button that is too small. */
  import { contrast, mix } from '../lib/color';

  let dark = $state(100);
  const grey = $derived(mix('#d6d6de', '#101014', dark / 100));
  const ratio = $derived(contrast('#ffffff', grey));

  let near = $state(14);
  let far = $state(14);
  const grouped = $derived(far >= near * 2 && near <= 10);

  let size = $state(14);
  let spot = $state({ x: 12, y: 20 });
  let hits = $state(0);
  let since = 0;
  let took = $state<number[]>([]);
  const mean = $derived(took.length ? Math.round(took.reduce((sum, value) => sum + value, 0) / took.length) : 0);
  const places = [{ x: 74, y: 58 }, { x: 30, y: 66 }, { x: 84, y: 16 }, { x: 48, y: 36 }, { x: 8, y: 70 }, { x: 62, y: 8 }];
  const press = () => {
    const now = performance.now();
    if (since) took = [...took, now - since].slice(-5);
    since = now;
    spot = places[hits % places.length];
    hits += 1;
  };
  const again = () => {
    since = 0;
    took = [];
  };
  const done = $derived([ratio >= 4.5 && ratio < 5.2, grouped, size >= 24 && took.length > 2]);
</script>

<div class="tries">
  <p class="tries__score" role="status"><strong>{done.filter(Boolean).length}</strong> of 3 solved</p>
  <section class="try" data-done={done[0]}>
    <div class="try__text"><h2>Grey on white</h2><p>The designer wants it light. Take away as much as you can and stop just before it is gone.</p>
      <label for="dark"><span>Darkness</span><output>{ratio} to 1</output></label><input id="dark" type="range" min="0" max="100" bind:value={dark} />
      <p class="try__say">{ratio < 4.5 ? 'Too far. Text of this size needs 4.5 to 1.' : ratio < 5.2 ? 'Right there. That is the lightest grey that is still text.' : 'Still very dark. Go on.'}</p></div>
    <div class="try__stage"><p class="sample" aria-hidden="true" style={`color:${grey}`}>Your parcel is with a neighbour. We did not write down which one.</p></div>
  </section>
  <section class="try" data-done={done[1]}>
    <div class="try__text"><h2>Which label is it?</h2><p>All gaps are the same, so nobody knows which label belongs to which field. Fix it with two numbers.</p>
      <label for="near"><span>Label to its field</span><output>{near} px</output></label><input id="near" type="range" min="2" max="40" step="2" bind:value={near} />
      <label for="far"><span>Field to the next label</span><output>{far} px</output></label><input id="far" type="range" min="2" max="60" step="2" bind:value={far} />
      <p class="try__say">{grouped ? 'Now the eye does the work alone. No line was needed.' : 'What belongs together should be at least twice as close.'}</p></div>
    <div class="try__stage"><div class="crowd" aria-hidden="true" style={`--near:${near}px;--far:${far}px`}><b>Street</b><i></i><b>Town</b><i></i><b>Country</b><i></i></div></div>
  </section>
  <section class="try" data-done={done[2]}>
    <div class="try__text"><h2>Catch the button</h2><p>Press it a few times. Then make it larger, and press again. The number tells you what your hand already knows.</p>
      <label for="size"><span>Size</span><output>{size} px</output></label><input id="size" type="range" min="10" max="72" step="2" bind:value={size} onchange={again} />
      <p class="try__say">{!mean ? 'Waiting for your first two presses.' : `${mean} ms from one press to the next. ${size < 24 ? 'WCAG asks for at least 24 px.' : 'Large enough for a thumb on a bus.'}`}</p></div>
    <div class="try__stage"><button type="button" class="target" aria-label="Catch me" style={`left:${spot.x}%;top:${spot.y}%;width:${size}px;height:${size}px`} onclick={press}></button></div>
  </section>
</div>
