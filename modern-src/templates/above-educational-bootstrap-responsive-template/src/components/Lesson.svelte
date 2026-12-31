<script lang="ts">
  /*
   * The headline as the first lesson. Its letters, colours and motion can be changed in four
   * columns, one for each course, and the first column shows the CSS that comes out of it.
   */
  import { contrast } from '../lib/color';

  let word = $state('Above');
  let weight = $state(950);
  let slant = $state(0);
  let casual = $state(0.6);
  let mono = $state(0);
  let space = $state(-0.05);
  let back = $state('');
  let front = $state('');
  let time = $state(700);
  let curve = $state('out');
  let round = $state(0);
  let copied = $state('');
  let box = $state<HTMLElement>();
  let size = $state('');

  const curves: Record<string, [string, string]> = {
    out: ['Lands softly', 'cubic-bezier(.1, .8, .2, 1)'],
    back: ['Overshoots', 'cubic-bezier(.3, 1.8, .5, 1)'],
    line: ['Like a machine', 'linear'],
  };
  const backs = ['#c8ff2f', '#ffffff', '#ff5a3c', '#1b2be0', '#0d0d0f'];
  const fronts = ['#0d0d0f', '#5a16e0', '#ffffff', '#ffd84a', '#ff8ade'];

  const shown = $derived(word.trim() || 'Above');
  const paper = $derived(back || backs[0]);
  const ink = $derived(front || fronts[0]);
  const ratio = $derived(contrast(paper, ink));
  const verdict = $derived(ratio >= 7 ? 'Reads well, also in the sun.' : ratio >= 4.5 ? 'Fine for any text.' : ratio >= 3 ? 'Only for letters this large.' : 'Nobody will read this.');
  const css = $derived(
    `h1 {\n  font-weight: ${weight};\n  font-variation-settings:\n    "slnt" ${slant}, "CASL" ${casual},\n    "MONO" ${mono};\n  letter-spacing: ${space}em;\n${back || front ? `  color: ${ink};\n  background: ${paper};\n` : ''}  animation: rise ${time}ms\n    ${curves[curve][1]};\n}`,
  );

  $effect(() => {
    if (!box) return;
    const watch = new ResizeObserver(() => (size = `${Math.round(box!.offsetWidth)} × ${Math.round(box!.offsetHeight)}`));
    watch.observe(box);
    return () => watch.disconnect();
  });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      copied = 'Copied.';
    } catch {
      copied = 'Your browser does not allow it. Select the text instead.';
    }
  };
  const surprise = () => {
    const any = (from: number, to: number, step: number) => Number((from + Math.round((Math.random() * (to - from)) / step) * step).toFixed(2));
    weight = any(300, 1000, 10);
    slant = any(-15, 0, 1);
    casual = any(0, 1, 0.1);
    mono = any(0, 1, 0.1);
    space = any(-0.08, 0.04, 0.01);
  };
</script>

<section class="lesson" style={`--time:${time}ms;--curve:${curves[curve][1]};${back ? `--paper:${back};` : ''}${front ? `--front:${front};` : ''}`}>
  <div class="lesson__stage">
    <div class="frame" bind:this={box}>
      <h1 aria-label={shown} style={`--letters:${shown.length};--space:${space};font-weight:${weight};font-variation-settings:"slnt" ${slant},"CASL" ${casual},"MONO" ${mono},"CRSV" ${slant < -7 ? 1 : 0};letter-spacing:${space}em`}>
        {#key round}<span class="frame__word" aria-hidden="true">{#each [...shown] as letter, index (index)}<span style={`--i:${index}`}><i>{letter}</i></span>{/each}</span>{/key}
      </h1>
      {#each Array.from({ length: 8 }) as _, index (index)}<b class={`grip grip--${index}`} aria-hidden="true"></b>{/each}
      <p class="frame__size" aria-hidden="true">{size}</p>
    </div>
  </div>
  <p class="lesson__lead">This headline is the first lesson. Change it.</p>
  <div class="lesson__four">
    <div class="tool">
      <h2><a href="courses.html#ui">Interface design</a></h2>
      <label for="word">Word</label><input id="word" type="text" maxlength="10" bind:value={word} autocomplete="off" spellcheck="false" />
      <label for="weight"><span>Weight</span><output>{weight}</output></label><input id="weight" type="range" min="300" max="1000" step="10" bind:value={weight} />
      <label for="slant"><span>Slant</span><output>{-slant}°</output></label><input id="slant" type="range" min="-15" max="0" step="1" bind:value={slant} style="direction:rtl" aria-valuetext={`${-slant} degrees`} />
      <label for="casual"><span>Brush</span><output>{Math.round(casual * 100)}%</output></label><input id="casual" type="range" min="0" max="1" step="0.05" bind:value={casual} />
      <label for="mono"><span>Typewriter</span><output>{Math.round(mono * 100)}%</output></label><input id="mono" type="range" min="0" max="1" step="0.05" bind:value={mono} />
      <label for="space"><span>Spacing</span><output>{Math.round(space * 100)}</output></label><input id="space" type="range" min="-0.08" max="0.06" step="0.01" bind:value={space} />
      <button type="button" class="link" onclick={surprise}>Surprise me</button>
    </div>
    <div class="tool">
      <h2><a href="courses.html#motion">Interaction</a></h2>
      <button type="button" class="btn" onclick={() => (round += 1)}>Let it rise</button>
      <label for="time"><span>Time</span><output>{time} ms</output></label><input id="time" type="range" min="100" max="2000" step="50" bind:value={time} />
      <fieldset><legend>Curve</legend>{#each Object.entries(curves) as [id, [name]] (id)}<label class="pick"><input type="radio" name="curve" value={id} bind:group={curve} onchange={() => (round += 1)} /><span>{name}</span></label>{/each}</fieldset>
    </div>
    <div class="tool">
      <h2><a href="courses.html#people">User research</a></h2>
      <fieldset class="dabs"><legend>Behind</legend>{#each backs as color (color)}<label><input type="radio" name="back" value={color} bind:group={back} aria-label={`Behind ${color}`} /><span style={`background:${color}`}></span></label>{/each}</fieldset>
      <fieldset class="dabs"><legend>In front</legend>{#each fronts as color (color)}<label><input type="radio" name="front" value={color} bind:group={front} aria-label={`In front ${color}`} /><span style={`background:${color}`}></span></label>{/each}</fieldset>
      <p class="tool__ratio"><strong>{ratio}</strong> to 1</p>
      <p role="status">{verdict}</p>
      <button type="button" class="link" onclick={() => { back = ''; front = ''; }}>Our colours again</button>
    </div>
    <div class="tool">
      <h2><a href="courses.html#web">Web development</a></h2>
      <pre><code>{css}</code></pre>
      <button type="button" class="btn" onclick={copy}>Copy the CSS</button>
      <p role="status">{copied}</p>
    </div>
  </div>
</section>
