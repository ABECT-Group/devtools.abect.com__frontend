// All visible copy for /ai. Inline syntax understood by the page renderer:
// **bold** and [label](/route) — internal routes become client-side links.

export const H1       = 'Why use an online tool when you have Claude Code?'
export const SUBTITLE = 'AI coding agents write and refactor code. For converting, compressing, encoding and generating to a fixed spec, a browser tool is still faster, exact and private. Here is where each one wins.'

export const RETIRED_NOTE = 'This address used to host Lora, our AI assistant. It was retired on December 1, 2026 — the free browser tools are unchanged, and the reasoning below is part of why.'

export const INTRO = [
  "Claude Code, OpenAI Codex, Cursor and GitHub Copilot changed how software gets written. An agent can read a repository, plan a change across a dozen files, run the tests and fix what broke. It is reasonable to ask whether a page that converts PNG to WebP still has a reason to exist.",
  "It does — because a large share of a developer's day is not writing code. It is moving data between formats, shrinking an image before it ships, decoding a token to see what is inside, or producing a snippet that has to match a published spec exactly. Those jobs have one correct answer, and a tool built for that one answer gets there faster, cheaper and more reliably than a language model reasoning its way towards it.",
]

export const SECTIONS = [
  {
    heading: 'AI agents are excellent — at a different job',
    blocks: [
      { type: 'p', text: "An AI coding agent is at its best when the task needs **judgement**: understanding unfamiliar code, choosing between designs, writing the glue between two libraries, or explaining why a test fails. Nothing on this site competes with that, and it should not try." },
      { type: 'p', text: "The catch is that an agent applies the same machinery to every request. Ask it to turn a JSON array into CSV and it will either generate the CSV token by token, or write and run a small script to do it. Both work — but the first is probabilistic, and the second means a runtime, a dependency and a diff to review for a job that takes a dedicated tool one click." },
      { type: 'ul', items: [
        '**Use the agent** when the answer depends on context only it can read: your codebase, your conventions, your bug.',
        '**Use a tool** when the answer is fully defined by the input and a spec: a format, an encoding, an image size.',
      ] },
    ],
  },
  {
    heading: 'Conversions need the same answer every time',
    blocks: [
      { type: 'p', text: "A converter is deterministic: the same input produces the same output, byte for byte, on every run. It applies one rule to every row, every key and every tag — it cannot get bored on row 4,000, reorder columns because they looked better, or quietly “fix” a value it thought was a typo." },
      { type: 'p', text: "A language model writing the output itself is a different kind of process. On a short sample it is usually right. On a long file it has to keep thousands of values exactly as they were, and a large enough file can exceed the model's output limit, so the reply stops mid-file or turns into a summary. The errors that do slip through are the worst kind: plausible-looking values that nobody checks." },
      { type: 'h3', text: 'Where this matters most' },
      { type: 'ul', items: [
        '**Data exports** — a CSV that feeds an import or a report must not lose, merge or reformat rows.',
        '**Config files** — YAML and JSON that drive deployments, where one changed type breaks a pipeline.',
        '**Markup** — HTML to Markdown or JSX, where every attribute has an exact counterpart.',
      ] },
    ],
    tools: [
      { to: '/json-to-csv', name: 'JSON to CSV', desc: 'Every object becomes a row — comma, semicolon or tab' },
      { to: '/csv-to-json', name: 'CSV to JSON', desc: 'Any delimiter — the header row becomes the keys' },
      { to: '/yaml-to-json', name: 'YAML to JSON', desc: 'Exact structure, no reinterpreted values' },
      { to: '/html-to-markdown', name: 'HTML to Markdown', desc: 'Clean Markdown from any HTML fragment' },
    ],
  },
  {
    heading: 'Your files stay on your device',
    blocks: [
      { type: 'p', text: "When an agent reads a file to work on it, the contents become part of the prompt — and with a cloud model, the prompt is sent to the provider's servers. That is the deal you accept for the agent's capabilities, and for source code it is usually fine. For some files it is not." },
      { type: 'p', text: "Every tool on this site runs in your browser. The file is read with the File API, processed on your own CPU and handed back as a download. There is no upload step to trust, because there is no server to upload to — the tools keep working with the network disconnected." },
      { type: 'ul', items: [
        "**Phone photos** — HEIC images from an iPhone carry GPS coordinates in their metadata. Converting them in the browser keeps those coordinates off every server, including ours.",
        "**Tokens and credentials** — the payload of a JWT is only Base64URL. Decoding it locally lets you read the claims without pasting a live token into a chat.",
        "**Client material** — screenshots, contracts and product photos you are not entitled to share with a third-party processor.",
      ] },
    ],
    tools: [
      { to: '/heic-to-jpg', name: 'HEIC to JPG', desc: 'iPhone photos to JPG, decoded on your device' },
      { to: '/base64-decode', name: 'Base64 Decode', desc: 'Read a JWT payload or encoded string locally' },
      { to: '/compress-jpg', name: 'Compress JPG', desc: 'Shrink photos without sending them anywhere' },
    ],
  },
  {
    heading: 'Images are a canvas job, not a prompt',
    blocks: [
      { type: 'p', text: "An agent cannot resize or recompress an image by thinking about it. It has to call a program — ImageMagick, sharp, Pillow — which means that program must be installed, the agent must pick the right flags, and you must trust the result without seeing it until it is written to disk." },
      { type: 'p', text: "A browser tool does the same work with the encoders already built into your browser, and shows you the result before you download it: the new file size, a preview, and a quality slider you can move until the trade-off looks right. For three screenshots or a folder of product photos, that loop is faster than describing what you want." },
      { type: 'p', text: "Batch work is covered too: drop a whole folder, adjust quality per file or for the batch, and download everything as one ZIP. For thousands of images in a build pipeline, a script is the right answer — and writing that script is a perfect job for an agent." },
    ],
    tools: [
      { to: '/webp-converter', name: 'WebP Converter', desc: 'Any image to WebP, original and new size side by side' },
      { to: '/compress-png', name: 'Compress PNG', desc: 'Lossless compression, metadata stripped' },
      { to: '/favicon-generator', name: 'Favicon Generator', desc: 'ICO and PNG sizes from text, emoji or an image' },
      { to: '/image-to-pixel-art', name: 'Image to Pixel Art', desc: 'Pixel size and palette sliders, PNG export' },
    ],
  },
  {
    heading: 'Exact specs with a preview beat a confident guess',
    blocks: [
      { type: 'p', text: "Structured data, meta tags and Open Graph images are defined by specs that change: schema.org adds properties, Google narrows which rich results it shows, social networks crop images their own way. A model answers from what it learned during training, and it states an outdated rule with the same confidence as a current one." },
      { type: 'p', text: "The generators here are forms built against the spec. They emit only properties that exist, list every required field you have not filled in yet, and show the result as it will appear — a search snippet with title and description length, a share card cropped to 1200×630, a QR code you can scan before you print it." },
      { type: 'ul', items: [
        '**No invented properties** — a form cannot output a field it does not have.',
        '**Visible limits** — character counts and crop frames instead of “should be fine”.',
        '**Nothing to verify twice** — the preview is the output.',
      ] },
    ],
    tools: [
      { to: '/meta-tags-generator', name: 'Meta Tag Generator', desc: 'Title, description and OG tags with a live snippet' },
      { to: '/og-image-generator', name: 'OG Image Generator', desc: 'Crop and export share images at 1200×630' },
      { to: '/faq-schema-generator', name: 'FAQ Schema Generator', desc: 'FAQPage JSON-LD with required-field checks' },
      { to: '/wifi-qr-code-generator', name: 'WiFi QR Code Generator', desc: 'Guests scan to join — WPA3 and hidden networks' },
    ],
  },
  {
    heading: 'Browser tool vs AI coding agent at a glance',
    blocks: [
      { type: 'table', headers: ['', 'Browser tool', 'AI coding agent'], rows: [
        ['Same input → same output', 'Always', 'Not guaranteed when it writes the output itself'],
        ['Where your file goes', 'Stays on your device', 'Sent to the model provider as context'],
        ['Setup', 'Open a page', 'Install, sign in, often a local runtime for scripts'],
        ['Cost per use', 'Free, no limit', 'Subscription or API usage'],
        ['Time for one small task', 'Seconds', 'A prompt, a wait, a review'],
        ['Preview before you commit', 'Built in', 'Usually after the file is written'],
        ['Tasks that need judgement', 'Not its job', 'Its strength'],
        ['Thousands of files in CI', 'Not its job', 'Have it write the script'],
      ] },
    ],
  },
  {
    heading: 'When the AI agent is the right call',
    blocks: [
      { type: 'p', text: "Being fair to the agent matters, because picking the wrong tool in either direction wastes time. Reach for Claude Code, Codex or a similar agent when:" },
      { type: 'ul', items: [
        '**The change spans files** — converting a whole component library, renaming a prop everywhere it is used.',
        '**The input has logic** — a JSX component whose output depends on props and state has no single static HTML until it runs.',
        '**The job repeats** — anything you will do weekly belongs in a script or a build step, and an agent writes those well.',
        '**You need an explanation** — why a schema fails validation, what a regular expression matches, how a format works.',
      ] },
      { type: 'p', text: "A good rule of thumb: if the task is one artifact, defined by a spec, and you want to see the result right away, use a tool. If it is spread across a codebase or needs a decision, use the agent." },
    ],
  },
  {
    heading: 'A workflow that uses both',
    blocks: [
      { type: 'p', text: "The two are not rivals; they cover different halves of shipping a page. A typical flow looks like this:" },
      { type: 'ul', items: [
        '**Build** the page or feature with your agent — layout, components, data fetching.',
        '**Optimise the assets** in the browser: [compress the hero image](/compress-jpg), [convert it to WebP](/jpg-to-webp), [generate the favicon set](/favicon-generator).',
        '**Write the head** with the [meta tag generator](/meta-tags-generator) and an [Open Graph image](/og-image-generator), checking the previews.',
        '**Add structured data** with a [schema generator](/product-schema-generator), then paste it where your agent wired up the head.',
      ] },
      { type: 'p', text: "The agent never has to read your images or your customers' data, the assets come out exactly to spec, and the expensive model time goes to the work that actually needs it." },
    ],
  },
]

export const FAQ = [
  {
    question: 'Can Claude Code convert or compress images?',
    answer: 'Yes, if an image program such as ImageMagick, sharp or Pillow is available — the agent writes and runs a command that calls it. That is the right approach for a repeatable pipeline. For a handful of files, a browser tool needs no installation, shows the result and the new file size before you download, and never sends the images anywhere.',
  },
  {
    question: 'Why not just ask an AI chat to convert JSON to CSV?',
    answer: 'For a short sample it usually works. On a large file the model has to reproduce every value exactly, and the output can exceed its limit, so the reply stops early or gets summarised. A converter applies the same rule to every row and returns the same result every time.',
  },
  {
    question: 'Is it safe to paste a JWT into an AI chat to decode it?',
    answer: 'The token is sent to the model provider as part of the prompt, so a live token leaves your control. The payload is only Base64URL-encoded, so a local Base64 decoder shows the same claims without the token leaving your browser.',
  },
  {
    question: 'Can an AI agent generate valid JSON-LD schema markup?',
    answer: 'Often, yes. It can also add properties that do not exist in schema.org, miss a field Google requires, or follow a rich result rule that has since changed. A form-based generator emits only defined properties and lists missing required fields, so check an AI draft against the spec either way.',
  },
  {
    question: 'Are online tools slower than an AI agent for batch work?',
    answer: 'For dozens of files, no — drop them all, adjust the settings and download one ZIP. For thousands of files or a job that runs on every build, a script is better, and asking an agent to write that script is a good use of it.',
  },
  {
    question: 'Do these browser tools upload my files?',
    answer: 'No. Every tool on this site processes files and text in your browser with the Canvas, File and Blob APIs. Open DevTools and watch the Network panel while you use one — no file is transferred, and the tools keep working offline once the page has loaded.',
  },
  {
    question: 'Which is cheaper, an online tool or an AI coding agent?',
    answer: 'The tools here are free, with no account and no usage limit. AI coding agents need a subscription or API usage, which is worth paying for when the task needs reasoning and wasted on a one-click conversion.',
  },
  {
    question: 'What happened to Lora, the AI assistant that used to be on this page?',
    answer: 'Lora was retired on December 1, 2026, together with user accounts, to keep the site focused on free tools that run entirely in your browser. The changelog entry for that date and the Privacy Policy explain what happens to the data of former accounts.',
  },
  {
    question: 'Will the browser tools stay free?',
    answer: 'Yes. They run on your own device, so there is no server cost to recover and nothing to put behind a login. No account is needed to use any of them.',
  },
  {
    question: 'Should I stop using AI coding agents?',
    answer: 'No. Use them for what they are best at: work that spans a codebase, needs judgement or should become a script. Use a dedicated tool when the task is a single conversion or a snippet defined by a spec, and you want the exact result immediately.',
  },
]
