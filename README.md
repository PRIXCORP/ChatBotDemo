# Angular 20 ChatBot

A simple full-screen chatbot built with Angular 20. It replies using keyword rules, so it needs no backend or API key.

## Features

- Full-screen chat layout for desktop and mobile
- “Bot is typing…” indicator
- Automatic scrolling to the newest message
- Standalone component, signals and built-in control flow (`@for`, `@if`)

## Prerequisites

- Node.js 20.19+, 22.12+ or 24.x
- npm

Angular 20’s long-term support ended on 28 November 2026. Upgrade to a supported version before using this in production.

## Getting started

In the project folder, run:

```bash
npm install
npx ng serve --open
```

The app opens at `http://localhost:4200`.

## Project structure

```
src/
├── app/
│   ├── app.ts        # Chat component: messages, sending, scrolling
│   ├── app.html      # Chat template
│   ├── app.css       # Chat styles
│   └── chat-bot.ts   # Reply logic
└── styles.css        # Global styles
```

## Things to try

| You type        | Bot replies with              |
|-----------------|-------------------------------|
| hi, hello, hey  | A greeting                    |
| time            | The current time              |
| help            | Suggestions of what to say    |
| bye             | A goodbye message             |
| anything else   | A prompt to type “help”       |

## Customising

Add a rule in `getReply()` in `src/app/chat-bot.ts`, above the final `return`:

```ts
if (text.includes('name')) return 'I am ChatBot.';
```

## Build for production

```bash
npx ng build
```

The output is written to the `dist/chatbot` folder.

## Connecting an AI model

Have `ChatBot` call your own backend with `HttpClient`, and let the backend call the AI service. Never put an API key in the Angular code. `getReply()` would then return an `Observable` or `Promise`, so update `send()` in `app.ts` to match.
