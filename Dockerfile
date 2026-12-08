FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci && if [ -x ./node_modules/.bin/playwright ]; then ./node_modules/.bin/playwright install --with-deps chromium; fi
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY docker/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 8080
