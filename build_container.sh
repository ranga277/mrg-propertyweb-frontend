set -x
sudo docker build  --build-arg project=smsa2p-frontend -t $1 .
