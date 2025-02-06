
# Stage 1: Build the Vue.js app
FROM node:18-alpine AS build-stage
#FROM gcr.io/google-appengine/nodejs AS build-stage
WORKDIR /home/mrg

# Ensure Vue CLI is installed globally(added 02/06/2025)
#RUN npm install -g @vue/cli

COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with Node.js
#FROM gcr.io/google-appengine/nodejs AS production-stage
FROM node:18-alpine AS production-stage
WORKDIR /home/mrg

# Copy the built files
COPY --from=build-stage /home/mrg/dist ./dist
COPY server.js ./
# COPY .env ./

RUN npm install express http-proxy-middleware dotenv

EXPOSE 80

CMD ["node", "server.js"]

################################################################################################

# # Step 1: Build the Vue.js app
# FROM node:16 as build-stage

# WORKDIR /home/mrg

# #COPY package*.json ./

# COPY . /home/mrg

# RUN npm install

# RUN npm run build

# #RUN node -v > /home/mrg/node_version.txt
# #RUN ls -al /home/mrg/
# #RUN cat /home/mrg/node_version.txt

# # Step 2: Serve the Vue.js app using nginx
# FROM nginx:alpine as production-stage

# RUN apk add --no-cache \
#     sudo \
#     git \
#     vim \
#     openssh-client \
#     procps \
#     coreutils \
#     curl \
#     bash  # Add bash here

# COPY --from=build-stage /home/mrg/dist /usr/share/nginx/html
# #COPY --from=build-stage /home/mrg/node_version.txt /usr/share/nginx/html/node_version.txt

# EXPOSE 80

# CMD ["nginx", "-g", "daemon off;"]
