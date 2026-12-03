// Install the temporary thank-you dialog before site.js binds its trigger.
(() => {
  const template = document.createElement("template");
  template.innerHTML = `
  <style>
    .cloud-march-stage {
      position: relative;
      container-type: inline-size;
      overflow: hidden;
      padding-block: 18px 12px;
    }
    .cloud-march {
      display: flex;
      justify-content: center;
      gap: clamp(6px, 3.2cqw, 14px);
      color: var(--terminal-text);
      font: 400 clamp(6px, 3.25cqw, 14px)/1.17 var(--mono);
    }
    .cloud-march .marcher, .cloud-march-stage .march-burst {
      margin: 0;
      padding: 0;
      font: inherit;
      white-space: pre;
      overflow-wrap: normal;
    }
    .cloud-march .marcher {
      --stride-time: 700ms;
      --stride-count: 6;
      --stride-offset: 0ms;
      --bounce-height: -.12em;
      flex: 0 0 15ch;
      overflow: visible;
      color: inherit;
    }
    .cloud-march .marcher:nth-child(2) {
      --stride-time: 840ms;
      --stride-count: 5;
      --stride-offset: -130ms;
      --bounce-height: -.08em;
    }
    .cloud-march .marcher:nth-child(3) {
      --stride-time: 600ms;
      --stride-count: 7;
      --stride-offset: -220ms;
      --bounce-height: -.19em;
    }
    .marcher-sign, .marcher-dot { color: var(--code-accent); }
    .marcher-sign b, .marcher-dot { font-weight: 700; }
    .marcher-eyes::before { content: "o o"; }
    .marcher-mouth::before { content: "\\\\_/"; }
    .marcher-legs { display: block; height: 2lh; overflow: hidden; }
    .marcher-stride, .marcher-stride > span { display: block; }
    .marcher-stride > span { height: 2lh; }
    .march-finale { position: absolute; inset: 0; pointer-events: none; }
    .cloud-march-stage .march-burst {
      position: absolute;
      top: var(--burst-y);
      left: var(--burst-x);
      color: var(--burst-color);
      text-shadow: 0 0 .45em currentColor;
      padding: 0;
      overflow: visible;
      font: 700 clamp(8px, 3.4cqw, 15px)/1.04 var(--mono);
      opacity: 0;
    }
    .march-burst:nth-child(1) {
      --burst-x: 23%; --burst-y: 47%; --burst-delay: 10.08s; --burst-color: #ff54c8;
    }
    .march-burst:nth-child(2) {
      --burst-x: 52%; --burst-y: 30%; --burst-delay: 10.38s; --burst-color: #ffdf4d;
    }
    .march-burst:nth-child(3) {
      --burst-x: 78%; --burst-y: 59%; --burst-delay: 10.75s; --burst-color: #37edff;
    }
    .thanks-actions .thanks-replay { margin-inline-end: auto; }

    @media (prefers-reduced-motion: no-preference) {
      .thanks-dialog[open] .cloud-march {
        animation: cloud-march-crossing 10s linear both;
      }
      .thanks-dialog[open] .marcher {
        animation-name: cloud-march-bob, cloud-march-bob;
        animation-timing-function: ease-in-out;
      }
      .thanks-dialog[open] .marcher-stride {
        animation-name: cloud-march-steps, cloud-march-steps;
        animation-timing-function: steps(1, end);
      }
      .thanks-dialog[open] .marcher, .thanks-dialog[open] .marcher-stride {
        animation-duration: var(--stride-time);
        animation-iteration-count: var(--stride-count);
        animation-delay: var(--stride-offset), calc(5.8s + var(--stride-offset));
      }
      .thanks-dialog[open] .marcher-eyes::before {
        animation: cloud-march-blink 2.1s steps(1, end) infinite;
      }
      .thanks-dialog[open] .marcher-mouth::before {
        animation: cloud-march-grin 1.4s steps(1, end) infinite;
      }
      .thanks-dialog[open] .marcher:nth-child(2) .marcher-eyes::before,
      .thanks-dialog[open] .marcher:nth-child(2) .marcher-mouth::before { animation-delay: -.48s; }
      .thanks-dialog[open] .marcher:nth-child(3) .marcher-eyes::before,
      .thanks-dialog[open] .marcher:nth-child(3) .marcher-mouth::before { animation-delay: -.93s; }
      .thanks-dialog[open] .march-burst {
        animation: cloud-march-firework 1.65s ease-out var(--burst-delay) both;
      }

      @keyframes cloud-march-crossing {
        from { transform: translateX(-100%); }
        42%, 58% { transform: translateX(0); }
        to { transform: translateX(100%); }
      }
      @keyframes cloud-march-bob {
        0%, 50%, 100% { transform: translateY(0); }
        25%, 75% { transform: translateY(var(--bounce-height)); }
      }
      @keyframes cloud-march-steps {
        0% { transform: translateY(-20%); }
        25% { transform: translateY(-40%); }
        50% { transform: translateY(-60%); }
        75% { transform: translateY(-80%); }
      }
      @keyframes cloud-march-blink {
        0%, 91%, 100% { content: "o o"; }
        85% { content: "- -"; }
      }
      @keyframes cloud-march-grin {
        0%, 55%, 100% { content: "\\\\_/"; }
        40% { content: "\\\\o/"; }
      }
      @keyframes cloud-march-firework {
        0% { opacity: 0; transform: translate(-50%, -15%) scale(.14); }
        12% { opacity: .94; }
        60% { opacity: .66; transform: translate(-50%, -55%) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -42%) scale(1.12); }
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .cloud-march-stage .march-burst { display: none; }
      .thanks-actions .thanks-replay { display: none; }
    }
  </style>

  <dialog class="thanks-dialog" id="floci-thanks-dialog" aria-labelledby="floci-thanks-title">
    <div class="terminal">
      <div class="terminal-bar">
        <span class="terminal-lights" aria-hidden="true"><i></i><i></i><i></i></span>
        <h2 id="floci-thanks-title">Thank-you receipt</h2>
      </div>
      <div class="cloud-march-stage" role="img" aria-label="Three clouds march across carrying signs that say thank you Floci. Fireworks follow.">
        <div class="cloud-march" aria-hidden="true">
          <pre class="marcher"><span class="marcher-sign">      +-------+
      | <b>thank</b> |
      +-------+</span>
              |
    .---.     |
  .'     '.   |
 .'        \`-.|
(       <span class="marcher-eyes"></span>   )
 \\      <span class="marcher-mouth"></span>\x20\x20\x20\x20
 '----------' <span class="marcher-dot">o</span>
<span class="marcher-legs"><span class="marcher-stride"><span>    |  |
    |_ |_</span><span>    /   \\
   /_    \\_</span><span>     | /
     |_\\_</span><span>     \\  /
      \\/_</span><span>     / |
    /_ |_</span></span></span></pre>
          <pre class="marcher"><span class="marcher-sign">      +-------+
      |  <b>you</b>  |
      +-------+</span>
              |
    .---.     |
  .'     '.   |
 .'        \`-.|
(       <span class="marcher-eyes"></span>   )
 \\      <span class="marcher-mouth"></span>\x20\x20\x20\x20
 '----------' <span class="marcher-dot">o</span>
<span class="marcher-legs"><span class="marcher-stride"><span>    |  |
    |_ |_</span><span>    /   \\
   /_    \\_</span><span>     | /
     |_\\_</span><span>     \\  /
      \\/_</span><span>     / |
    /_ |_</span></span></span></pre>
          <pre class="marcher"><span class="marcher-sign">      +-------+
      | <b>floci</b> |
      +-------+</span>
              |
    .---.     |
  .'     '.   |
 .'        \`-.|
(       <span class="marcher-eyes"></span>   )
 \\      <span class="marcher-mouth"></span>\x20\x20\x20\x20
 '----------' <span class="marcher-dot">o</span>
<span class="marcher-legs"><span class="marcher-stride"><span>    |  |
    |_ |_</span><span>    /   \\
   /_    \\_</span><span>     | /
     |_\\_</span><span>     \\  /
      \\/_</span><span>     / |
    /_ |_</span></span></span></pre>
        </div>
        <div class="march-finale" aria-hidden="true">
          <pre class="march-burst">    .\x20\x20\x20\x20
  \\ | /\x20\x20
. - * - .
  / | \\\x20\x20
    .    </pre>
          <pre class="march-burst">.   |   .
  \\ | /
--  *  --
  / | \\
&#x27;   |   &#x27;</pre>
          <pre class="march-burst">  . | .
   \\|/
.-- + --.
   /|\\
  . | .</pre>
        </div>
      </div>
      <p class="thanks-receipt"><span>to: the Floci team</span></p>
    </div>
    <form class="thanks-actions" method="dialog">
      <button class="text-action thanks-replay" type="button">Replay</button>
      <button class="text-action" type="submit" autofocus>Close</button>
      <a class="primary-button" href="https://floci.io/">Continue to Floci</a>
    </form>
  </dialog>
  `;
  const stage = template.content.querySelector(".cloud-march-stage");
  template.content.querySelector(".thanks-replay").addEventListener("click", () => {
    stage.hidden = true;
    // Apply display:none before restoring the stage so the CSS animations restart.
    void stage.offsetWidth;
    stage.hidden = false;
  });
  document.body.append(template.content);
})();
