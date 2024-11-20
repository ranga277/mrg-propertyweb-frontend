set -x
IMG_TAG=$1
sudo docker build -t $IMG_TAG .