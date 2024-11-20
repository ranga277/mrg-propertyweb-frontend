FROM node:18-alpine as base_layer


ENV HOME_DIR=/home/mrg
WORKDIR ${HOME_DIR}
COPY . ${HOME_DIR}

RUN apk update && \
    apk add --no-cache net-tools curl bind-tools htop procps vim iputils

RUN apk add --no-cache shadow sudo \
    groupadd -g 1005 grp-mrg \
    && useradd --uid 1006 --gid 1005 --shell /bin/sh --home-dir ${HOME_DIR}/users usr-mrg \
    && echo "usr-mrg ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers \
    && chown -R usr-mrg:grp-mrg ${HOME_DIR}

RUN ls -al

# Install dependencies
RUN npm install

# Fix any dependency issues
RUN npm audit fix

# Build the Vue.js application
RUN npm run build

# access port
EXPOSE 8080

USER usr-mrg

CMD [ "npm", "start" ]


# ngnx if required
# FROM nginx:stable-alpine as top_layer
# WORKDIR ${HOME_DIR}
# COPY --from=build-stage dist /usr/share/nginx/html
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]
