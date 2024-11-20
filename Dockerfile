# Step 1: Build the Vue.js app
FROM node:16 as build-stage

WORKDIR /home/mrg

#COPY package*.json ./

COPY . /home/mrg

RUN npm install

RUN npm run build

#RUN node -v > /home/mrg/node_version.txt
#RUN ls -al /home/mrg/
#RUN cat /home/mrg/node_version.txt

# Step 2: Serve the Vue.js app using nginx
FROM nginx:alpine as production-stage

RUN apk add --no-cache \
    sudo \
    git \
    vim \
    openssh-client \
    procps \
    coreutils \
    curl \
    bash  # Add bash here

COPY --from=build-stage /home/mrg/dist /usr/share/nginx/html
#COPY --from=build-stage /home/mrg/node_version.txt /usr/share/nginx/html/node_version.txt

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
