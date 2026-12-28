FROM oven/bun:1.4.5-slim

# Prisma's migration engine links against OpenSSL.
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Bun needs every workspace manifest to honour the lockfile.
COPY package.json bun.lock ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
RUN bun install --frozen-lockfile --production --filter @italian-uni-tool/api

COPY apps/api apps/api
WORKDIR /app/apps/api
RUN bunx --bun prisma generate

ENV NODE_ENV=production
USER bun
EXPOSE 4000
CMD ["bun", "src/server.ts"]
