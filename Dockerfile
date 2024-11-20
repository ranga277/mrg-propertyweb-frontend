FROM node:18-alpine as build-stage


ENV HOME_DIR=/home/mrg
WORKDIR ${HOME_DIR}

COPY . ${HOME_DIR}

RUN apk update && \
    apk add --no-cache net-tools curl bind-tools htop procps vim iputils shadow

RUN groupadd -g 1005 grp-mrg \
    && useradd --uid 1006 --gid 1005 --shell /bin/sh --home-dir ${HOME_DIR}/users usr-mrg \
    && echo "usr-mrg ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers \
    && chown -R usr-mrg:grp-mrg ${HOME_DIR}

RUN ls -al

# Install dependencies
RUN npm ci

# Fix any dependency issues
#RUN npm audit fix --force

# Build the Vue.js application
RUN npm run build

 access port
#EXPOSE 8080

USER usr-mrg

CMD [ "npm", "start" ]


# ngnx if required
# FROM nginx:stable-alpine as production-stage
# WORKDIR ${HOME_DIR}
# COPY --from=build-stage /home/mrg/dist /usr/share/nginx/html
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]
