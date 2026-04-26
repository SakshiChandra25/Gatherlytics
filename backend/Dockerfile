# Build stage for Node.js
FROM node:18

# Install Python and dependencies
RUN apt-get update && apt-get install -y python3 python3-pip && \
    ln -s /usr/bin/python3 /usr/bin/python

WORKDIR /app

# Install Node dependencies
COPY package*.json ./
RUN npm install

# Install Python dependencies
COPY models/requirements.txt ./models/requirements.txt
RUN pip3 install -r models/requirements.txt --break-system-packages

# Copy the rest of the backend code
COPY . .

EXPOSE 5000

CMD ["npm", "start"]
