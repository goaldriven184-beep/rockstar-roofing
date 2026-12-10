FROM node:22-alpine AS build
WORKDIR /app
COPY . .
# Canonical domain used in <link rel="canonical">, sitemap.xml and structured data.
ARG SITE_URL=https://rockstarfl.com
ENV SITE_URL=$SITE_URL
# Pull the current review count and rating before building.
RUN node scripts/update-reviews.mjs
RUN node build.mjs

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
