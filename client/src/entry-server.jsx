import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@fontsource/inter-tight/300.css";
import "@fontsource/inter-tight/300-italic.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/600.css";
import App from "./App.jsx";
import "./index.css";

/**
 * Renders a route to static markup for the prerender step.
 *
 * This returns the *body fragment* only. The surrounding document — the hashed
 * bundle and stylesheet tags — comes from the Vite build, and the prerender
 * script injects this fragment into its empty `#root`. Emitting a document
 * here would replace Vite's hashed asset URLs with a hardcoded `/src/main.jsx`,
 * which 404s in production.
 */
export default function entryServer(url) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30 * 1000,
        retry: 1,
      },
    },
  });

  return renderToString(
    <QueryClientProvider client={queryClient}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </QueryClientProvider>
  );
}
