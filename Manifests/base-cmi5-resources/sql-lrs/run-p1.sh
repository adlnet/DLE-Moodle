#!/bin/sh

export LRSQL_DB_HOST=$PGHOST
export LRSQL_DB_NAME=$PG_DATABASE
export LRSQL_DB_USER=$PG_USER
export LRSQL_DB_PASSWORD=$APP_DB_ADMIN_PASSWORD


java -Dcom.redhat.fips=false -server -cp customization:lrsql.jar lrsql.postgres.main $@