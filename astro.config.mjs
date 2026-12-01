import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://port.dikadevit.my.id",
  output: "server",
  session: false,
  adapter: cloudflare({
    imageService: "cloudflare",
  }),
});