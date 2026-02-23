#!/bin/bash

# Simple function to announce what we're doing
function announce() {
	echo ""
	echo "#===============================================================#"
	echo "#            Installing $1"
	echo "#===============================================================#"
}


announce "Git"

if ! [ -x "$(command -v git)" ]; then
	
	# Curl is easy
	apt install -y curl
	
else
	echo "Skipping, Git already installed!"
fi

announce "Curl"

if ! [ -x "$(command -v curl)" ]; then
	
	# Curl is easy
	apt-get install -y curl
	
else
	echo "Skipping, Curl already installed!"
fi

announce "Docker"

if ! [ -x "$(command -v docker)" ]; then
	
# Add Docker's official GPG key:
apt update
apt install ca-certificates curl
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc

# Add the repository to Apt sources:
tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Signed-By: /etc/apt/keyrings/docker.asc
EOF
# install docker and docker compose
apt update
apt install docker-ce 
apt-get install docker-compose-plugin

#fix permissions to allow non sudo excecution
groupadd docker
usermod -aG docker $1

else
	echo "Skipping, docker already installed!"
fi

