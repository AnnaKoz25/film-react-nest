#ставим легкую версию образа
FROM node:20-alpine AS builder
WORKDIR /frontend
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
#второй этап - новый образ, без ноды и npm, тут будет просто папка dist
FROM alpine AS production
WORKDIR /frontend
#копируем то, что собрал предыдущий этап
COPY --from=builder /frontend/dist ./dist/
#запускаем shell и указываем, что строка далее - это команда, которую надо выполнить
#команда удаляет старые ассеты, а потом копирует все папки со всеми файлами из dist (то, что собрал builder) в /volume
CMD ["sh", "-c", "rm -rf /volume/* && cp -r /frontend/dist/* /volume/"]