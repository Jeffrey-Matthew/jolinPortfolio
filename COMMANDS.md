# Portfolio commands

Run each command from the project root. See the [setup guide](README.md) for prerequisites.

| Task | Command |
| --- | --- |
| Install root, client, and server dependencies | `npm run install:all` |
| Start Vite and Express together | `npm run dev` |
| Start Vite alone | `npm run dev --prefix client` |
| Start Express alone | `npm run dev --prefix server` |
| Check the default Express endpoint | `curl http://localhost:3000/api/health` |
| Lint the client | `npm run lint --prefix client` |
| Run client tests once | `npm test --prefix client -- --run` |
| Run the server health test | `npm test --prefix server` |
| Type-check and build the client | `npm run build --prefix client` |
| Preview the client build | `npm run preview --prefix client` |
| Compile the server | `npm run build --prefix server` |
| Start the compiled server | `npm start --prefix server` |

The health endpoint returns `{"status":"ok","message":"Server is running"}`. It checks Express only.

The root `npm test` script exits with an error. The client has a Vitest configuration but no test files. Its one-shot command reports that and exits with code 1.
