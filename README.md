# MERN TypeScript Practice

A small task-list app built with React, Express, TypeScript, and MongoDB. The client talks to the API on port `5000`; the API stores tasks in the local `ts-practicee` database.

## PURPOSE
Just for practice purpose (typescript).

## Run locally

You need Node.js, npm, and MongoDB running on your machine.

In one terminal, start the API:

```sh
cd server
npm install
npm run dev
```

In another terminal, start the client:

```sh
cd client
npm install
npm run dev
```

Open the local URL printed by Vite. The API connects to `mongodb://localhost:27017/ts-practicee`.

## API

- `GET /tasks` returns tasks, newest first.
- `POST /tasks` creates a task. Send JSON with a `title` of at least three characters. `done` is optional and defaults to `false`.

For example:

```sh
curl -X POST http://localhost:5000/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Practice TypeScript"}'
```

## Checks

Run these from the relevant package directory:

- Client: `npm run lint` and `npm run build`
- Server: `npm run typecheck`
