"use client";

import { ChakraProvider } from "@chakra-ui/react";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { QueryProvider } from "@/lib/queryProvider";
import theme from "@/lib/theme";
import { useServerInsertedHTML } from "next/navigation";
import { useMemo } from "react";

function EmotionCacheProvider({ children }: { children: React.ReactNode }) {
  const cache = useMemo(() => {
    const c = createCache({ key: "css", prepend: true });
    c.compat = true;
    return c;
  }, []);

  useServerInsertedHTML(() => {
    const names = Object.keys(cache.inserted).join(" ");
    const css = Object.values(cache.inserted)
      .filter((v): v is string => typeof v === "string")
      .join(" ");

    if (!names || !css) return null;

    return (
      <style
        key={cache.key}
        data-emotion={`${cache.key} ${names}`}
        nonce={cache.nonce}
        dangerouslySetInnerHTML={{ __html: css }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <EmotionCacheProvider>
      <ChakraProvider theme={theme}>
        <QueryProvider>{children}</QueryProvider>
      </ChakraProvider>
    </EmotionCacheProvider>
  );
}
