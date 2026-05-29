FROM node:latest AS builder
WORKDIR /calculator
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN chmod +x ./node_modules/.bin/vite
RUN npm run build

FROM nginx:alpine AS runner
WORKDIR /usr/share/nginx/html
RUN rm -rf ./*
COPY --from=builder /calculator/dist .
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]