# Moodle LMS running on Apache/PHP with PostgreSQL

This repo is for standing up a [Moodle Site](https://moodle.org).

Build with Docker.

## Build with Docker

```
$ docker build ./
```

Plug-ins, patches, and configuration will be setup.

## Login to Moodle

Open a browser to your Moodle URL, you can begin setting up your Moodle site.

## Tests

<https://docs.moodle.org/dev/PHPUnit>

```bash
$ php composer.phar install
$ composer test:unit
$ composer lint
```

## Container Variables
### Moodle Database information
 - `PGHOST`: The URL to access the pgsql database server
 - `PGPORT`: The port used to access the pgsql database server
 - `PG_DATABASE`: Name of the moodle database. Default is usually moodle
 - `PGUSER`: Username for database user
 - `PGPASSWORD`: Password used to manipulate the moodle database

### Moodle Configuration
 - `MOODLE_HOST`: The URL for the moodle server. EX: `https://www.moodle.com`
 
### Sample env for docker-compose
```
MOODLE_SITE_LONG_NAME=
MOODLE_SITE_SHORT_NAME=
MOODLE_URL_SCHEME=
MOODLE_HOST=

MOODLE_ADMIN_USERNAME=
MOODLE_ADMIN_PASSWORD=
MOODLE_ADMIN_EMAIL=

PGHOST=
PGPORT=
PG_DATABASE=
PGUSER=
PGPASSWORD=
```


### Sample docker-compose file
This projecty is set up to work in the Platform 1 pipeline, but for local development we use docker-compose. Here is a sample docker-compose file:
```
version: '1.0'

services:

  webserver:
    image: "registry1.dso.mil/ironbank/opensource/nginx/nginx:1.23.1"
    depends_on:
      - moodle
    restart: unless-stopped
    ports:
      - 80:80
    volumes:
      - ./nginx-conf:/etc/nginx/conf.d
      - moodle_www-data:/var/www/html
    networks:
      - platform

  db:
    image: "registry1.dso.mil/ironbank/opensource/postgres/postgresql:13.6"
    restart: always
    environment:
      POSTGRES_USER: "moodle"
      POSTGRES_PASSWORD: "${MOODLE_DB_PASSWORD:?err}"
      POSTGRES_DB: "moodle"
    networks:
      - platform
    volumes:
      - moodle_db-data:/var/lib/postgresql/data
      
  moodle:
    build:
      context: .
    restart: always
    environment:
      PGHOST: "db"
      PG_DATABASE: "moodle"
      MOODLE_DATABASE_USER: ${MOODLE_DB_USER:-postgres}
      MOODLE_DATABASE_PASSWORD: "${MOODLE_DB_PASSWORD:?err}"
      PGPORT: ${MOODLE_DB_PORT:-5432}
      MOODLE_DB_TYPE: "${MOODLE_DB_TYPE:-pgsql}"
      MOODLE_SITE_LONG_NAME: "${MOODLE_SITE_LONG_NAME:?err}"
      MOODLE_SITE_SHORT_NAME: "${MOODLE_SITE_SHORT_NAME:?err}"
      MOODLE_URL_SCHEME: "${MOODLE_URL_SCHEME:-http}"
      MOODLE_HOST: "${MOODLE_HOST:?err}"
      PGUSER: "${MOODLE_ADMIN_USERNAME:?err}"
      PGPASSWORD: "${MOODLE_ADMIN_PASSWORD:?err}"
      MOODLE_ADMIN_EMAIL: "${MOODLE_ADMIN_EMAIL:?err}"
    networks:
      - platform
    volumes:
      - moodle_www-data:/var/www/html
      - moodle_moodle-data:/var/www/moodledata
    depends_on:
      - db

networks:
  platform:
    driver: bridge

volumes:
  letsencrypt:
    driver: local
  moodle_db-data:
    driver: local
  moodle_www-data:
    driver: local
  moodle_moodle-data:
    driver: local
```

## Adding to this repo
In order to add a plugin to this moodle setup, install the plugin's zip filr from the moodle store in the `plug-ins` folder, and create a tgz file from it.

Then in the Docker file add the following two lines
```
COPY plug-ins/<FILENAME?.tgz /tmp/moodle-files/
RUN tar -xzf /tmp/moodle-files/<FILENAME>.tgz -C /var/www/html/<PATH_TO_CORRECT_MOODLE_Folder>
```
