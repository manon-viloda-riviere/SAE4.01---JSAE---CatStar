FROM debian:latest
RUN apt-get update && apt-get install -y nodejs npm \
&& rm -rf /var/lib/apt/lists/*

COPY . /app
WORKDIR /app
RUN npm install && npm run build && rm -rf src
EXPOSE 3000
CMD ["npm", "run", "preview"]