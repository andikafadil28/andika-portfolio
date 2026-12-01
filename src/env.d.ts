/// <reference types="astro/client" />

type Env = {
  DB: D1Database;
  BUCKET: R2Bucket;
};

declare namespace App {
  interface Locals {
    runtime: {
      env: Env;
    };
  }
}
