FROM mcr.microsoft.com/playwright:v1.66.1-noble

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js ./

ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000
USER pwuser
CMD ["npm", "start"]
