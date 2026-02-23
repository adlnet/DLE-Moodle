FROM registry1.dso.mil/ironbank/opensource/nginx/nginx:1.26.2
#FROM nginx:alpine

ARG HOSTNAME

# Move our configuration into place
#
COPY nginx.conf /etc/nginx/nginx.conf

# Swap our environment variables
#
RUN sed "s/__HOSTNAME__/$HOSTNAME/g" -i /etc/nginx/nginx.conf
