set -x
sudo docker build  --build-arg project=propertyweb-frontend -t $1 .