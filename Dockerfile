# 1. Используем официальный Node.js образ
FROM node:20

# 2. Создаем рабочую директорию внутри контейнера
WORKDIR /app

# 3. Копируем package.json и package-lock.json (или yarn.lock)
COPY package*.json ./

# 4. Устанавливаем зависимости
RUN npm install

# 5. Копируем весь проект в контейнер
COPY . .

# 6. Открываем порт 3000 (для Render)
EXPOSE 3000

# 7. Команда для запуска backend
CMD ["node", "backend/server.js"]