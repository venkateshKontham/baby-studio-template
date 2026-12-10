# syntax=docker/dockerfile:1
# Vercel is the primary frontend target; this image is for local compose and self-hosting.

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Local development with hot reload (source is bind-mounted by docker compose).
FROM deps AS dev
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]

FROM deps AS builder
ENV NEXT_TELEMETRY_DISABLED=1 NEXT_OUTPUT=standalone
# Public, non-secret settings inlined into the client bundle at build time.
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ARG NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
ARG NEXT_PUBLIC_DEFAULT_THEME=luxury-pastel
ARG NEXT_PUBLIC_WHATSAPP_NUMBER=
ARG NEXT_PUBLIC_STUDIO_EMAIL=
ARG NEXT_PUBLIC_STUDIO_PHONE=
ARG NEXT_PUBLIC_STUDIO_ADDRESS=
ARG NEXT_PUBLIC_STUDIO_HOURS=
ARG NEXT_PUBLIC_MAPS_EMBED_URL=
ARG NEXT_PUBLIC_INSTAGRAM_URL=
ARG NEXT_PUBLIC_FACEBOOK_URL=
ARG NEXT_PUBLIC_YOUTUBE_URL=
ARG NEXT_PUBLIC_PINTEREST_URL=
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL \
    NEXT_PUBLIC_DEFAULT_THEME=$NEXT_PUBLIC_DEFAULT_THEME \
    NEXT_PUBLIC_WHATSAPP_NUMBER=$NEXT_PUBLIC_WHATSAPP_NUMBER \
    NEXT_PUBLIC_STUDIO_EMAIL=$NEXT_PUBLIC_STUDIO_EMAIL \
    NEXT_PUBLIC_STUDIO_PHONE=$NEXT_PUBLIC_STUDIO_PHONE \
    NEXT_PUBLIC_STUDIO_ADDRESS=$NEXT_PUBLIC_STUDIO_ADDRESS \
    NEXT_PUBLIC_STUDIO_HOURS=$NEXT_PUBLIC_STUDIO_HOURS \
    NEXT_PUBLIC_MAPS_EMBED_URL=$NEXT_PUBLIC_MAPS_EMBED_URL \
    NEXT_PUBLIC_INSTAGRAM_URL=$NEXT_PUBLIC_INSTAGRAM_URL \
    NEXT_PUBLIC_FACEBOOK_URL=$NEXT_PUBLIC_FACEBOOK_URL \
    NEXT_PUBLIC_YOUTUBE_URL=$NEXT_PUBLIC_YOUTUBE_URL \
    NEXT_PUBLIC_PINTEREST_URL=$NEXT_PUBLIC_PINTEREST_URL
COPY . .
RUN npm run build

FROM node:22-alpine AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder --chown=app:app /app/.next/standalone ./
COPY --from=builder --chown=app:app /app/.next/static ./.next/static
COPY --from=builder --chown=app:app /app/public ./public
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server.js"]
