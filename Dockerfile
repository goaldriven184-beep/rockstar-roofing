FROM node:22-alpine AS build
WORKDIR /app
COPY . .
# Canonical domain used in <link rel="canonical">, sitemap.xml and structured data.
ARG SITE_URL=https://rockstarfl.com
ENV SITE_URL=$SITE_URL
# Share-card images are served from the Railway domain, which always runs this site
# (rockstarfl.com may still point at the old site while the move is in progress).
ARG RAILWAY_PUBLIC_DOMAIN
ENV RAILWAY_PUBLIC_DOMAIN=$RAILWAY_PUBLIC_DOMAIN
# Pull the current review count and rating before building.
RUN node scripts/update-reviews.mjs
RUN node build.mjs

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
