FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 3001
ENV NEXT_PUBLIC_API_URL=http://localhost:3000
CMD ["npm", "run", "dev"]


