FROM node:24-bookworm-slim AS base
WORKDIR /studio
RUN npm install --global pnpm@9.15.1
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY apps ./apps
COPY packages ./packages
COPY infra ./infra
COPY tsconfig.json ./
RUN pnpm build
ENV NODE_ENV=production

FROM base AS worker
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg clamav ca-certificates chromium && rm -rf /var/lib/apt/lists/* && mkdir -p /studio/.local/models && chown -R node:node /studio/.local
ENV RENDER_BROWSER=/usr/bin/chromium FFMPEG_PATH=/usr/bin/ffmpeg FFPROBE_PATH=/usr/bin/ffprobe VIRUS_SCAN_PATH=/usr/bin/clamscan
USER node
CMD ["pnpm","worker"]

FROM base AS web
USER node
EXPOSE 3000
CMD ["pnpm","start"]
