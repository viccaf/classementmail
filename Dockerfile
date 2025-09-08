FROM node:18

# Installer n8n
WORKDIR /app
RUN npm install -g n8n

# Copier les fichiers nécessaires
COPY workflow.json /app/workflow.json
COPY llama-classifier.js /app/llama-classifier.js
COPY excel-writer.js /app/excel-writer.js

# Exposer le port n8n
EXPOSE 5678

# Démarrage de n8n
CMD ["n8n", "start"]
