FROM node:20-alpine AS builder
WORKDIR /backend
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
#второй этап
FROM node:20-alpine AS production
WORKDIR /backend
#зависимости только для прода
COPY --from=builder /backend/package*.json ./
RUN npm ci --omit=dev
#копируем итоговую директорию с собранным приложением
COPY --from=builder /backend/dist ./dist/
COPY --from=builder /backend/public ./public/
EXPOSE 3000
CMD ["node", "./dist/main.js"]