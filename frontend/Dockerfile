# Build stage
FROM node:20-alpine3.20 AS builder
WORKDIR /app
COPY package.json package‐lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm ci || npm install
COPY . .
RUN npm run build

# Runtime stage
FROM node:20-alpine3.20 AS runner
WORKDIR /app
ENV NODE_ENV=production

# Atualiza pacotes da Alpine
RUN apk update && apk upgrade --no-cache

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.mjs ./next.config.mjs
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "run", "start"]
