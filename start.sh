#!/bin/bash
# Generic Startup file that would run all the scripts in bin directory
#start.sh
# Copy any of the scripts that should run within the contanier at startup
# Make sure those scripts in bin directory start in the background.

#sudo -- sh -c "cat /var/opt/internalHosts.txt >> /etc/hosts"

nginx -g 'daemon off;'

tail -f /dev/null
