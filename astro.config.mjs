import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://port.dikadevit.my.id",
  output: "server",
  adapter: cloudflare({
    imageService: "cloudflare",
  }),
});