FROM oven/bun:1

WORKDIR /app

COPY package.json bun.lock ./
COPY apps/api/package.json ./apps/api/

RUN bun install --frozen-lockfile

COPY apps/api/prisma ./apps/api/prisma
RUN cd apps/api && bunx prisma generate

COPY apps/api/tsconfig.json ./apps/api/
COPY apps/api/src ./apps/api/src

EXPOSE 4000

CMD ["bun", "apps/api/src/index.ts"]
