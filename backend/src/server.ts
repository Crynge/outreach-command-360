import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? 4000);

createApp().listen(port, () => {
  console.log(`Outreach Command 360 backend listening on http://127.0.0.1:${port}`);
});
