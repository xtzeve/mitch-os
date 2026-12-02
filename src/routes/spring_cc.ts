import { createFileRoute } from "@tanstack/react-router";
import springCcHtml from "../../public/spring_cc.html?raw";

/** Static Spring CC accounts HTML at /spring_cc — no site shell, always noindex. */
export const Route = createFileRoute("/spring_cc")({
  server: {
    handlers: {
      GET: () =>
        new Response(springCcHtml, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "X-Robots-Tag": "noindex, nofollow",
          },
        }),
    },
  },
});
