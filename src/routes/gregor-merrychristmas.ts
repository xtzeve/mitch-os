import { createFileRoute } from "@tanstack/react-router";
import gregorMerryChristmasHtml from "../../public/gregor-merrychristmas.html?raw";

/** Static Zuehlke Merry Christmas HTML at /gregor-merrychristmas — no site shell, always noindex. */
export const Route = createFileRoute("/gregor-merrychristmas")({
  server: {
    handlers: {
      GET: () =>
        new Response(gregorMerryChristmasHtml, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "X-Robots-Tag": "noindex, nofollow",
          },
        }),
    },
  },
});
