FROM oven/bun:1

WORKDIR /app

COPY package.json bun.lock ./
COPY apps/web/package.json ./apps/web/

RUN bun install --frozen-lockfile

COPY apps/web ./apps/web

RUN cd apps/web && bun run build

EXPOSE 3000

CMD ["bun", "--cwd", "apps/web", "run", "start"]
