# MoodlePublicBundle
A shareable repo of Moodle along with some frequently used containers.

## Moodle with Collibora - Offline Connection Guide

This document covers the steps to stand up the Moodle environment with Collibora, ClamAV, the cmi5 Player, Collabora, and SQL-LRS.

**Note**: _This is configured to work on a local network only. For a public server, SSL will need to be configured via Certbot and the hostname information will be different._

### Starting Moodle for the first time PartyBus (fastest)

- Install Docker, Docker-Compose, and Git
  - If running on Ubuntu, you should be able to run `sudo ./install-reqs.sh <username>` in the the docker-compose directory and restart your machine
- Add a local DNS registration of moodle.local
  - In Ubuntu, run vi /etc/hosts and add the following entry
  - '127.0.0.1 moodle.local'
- In the docker-compose directory, run ./init-ssl.sh moodle.local
- Create you .env file. A Sample env file is included with the Moodle Bundle.
  - NOTE: the default passwords are NOT secure. Ensure you use secure passwords.
- Run docker compose up -d
- In your browser, navigate to <https://moodle.local>
- Create the admin account, and define Moodle Page settings
- Configure the Collibora Plugin:
  - Navigate to "Administration -> Plugins -> Activity modules -> Collaborative document"
  - Set the Collabora URL to <http://collabora:9980/collabora>
  - Enable "Explicitly allow Collabora url"
  - Press Save Changes
- Configure the cmi5 player
  - Navigate to Administration -> Plugins -> Activity modules -> cmi5 launch link
  - Configure the LRS Connection
    - **Note**: This needs to be the same configuration as in your .env file.
  - Connect to your cmi5 player plugin
    - Press the "Enter cmi5 player info" button
    - Punch in the information defined in the .env file
    - Name your player
    - Press save
- Configure the xAPI Logstore Plugin
  - Navigate to Administration -> Plugins -> Logging -> Manage log stores
  - Enable the Logstore plugin
  - Click on Logstore Settings
  - Configure the LRS Connection
    - **Note**: This does not need to be the same as in the .env, but it is recommended to use the same LRS
- Configure Cronjob
  - Enable cronjob in UI, with a secure pass
  - Set up a cronjob to curl endpoint every minute on host machine
- Turn off Edwiser warnings and general Moodle fixes
  - Search for "Custom CSS"
  - Enter the following Code
```
/\* Remove breadcrumbs \*/
# page-navbar {display: none;}

/\*Remove bottom section of popover on help icon \*/
.popover.footer .popover-body .footer-section:last-child {display: none;}

/\*Repair oversided nav elements in questionnaire \*/
# page-mod-questionnaire-questions .qcontainer .qnums ~ input\[type=image\] {
max-height: 1em;
}
```

- Set Moodle PHP CLI Path
  - Navigate to Site administration -> Server -> System Paths -> Path to PHP CLI
  - Set to "/usr/local/bin/php"
- Optional: Apply theming as desired

### Configuring local machines to connect to local Moodle instance

This section covers the required steps to enable a machine on the same network as your Moodle server to connect to the local server

- Get the local IP address of your server, should be something like `172.28.0.1`
- Add this IP address as a local DNS Entry to your client machine
  - Open "C:\\Windows\\System32\\drivers\\etc\\hosts" with a text editor such as notepad
  - At the very bottom add" &lt;IP Address&gt; moodle.local"
  - See previous section for Linux Instructions
- In your browser, verify that navigating to <https://moodle.local> resolves to your local Moodle instance.


This setup expects a 3 core processor with 16 gigs of RAM to raise and lower the specs of your server, you will need to modify the `rescources` property of your containers within the `docker-compose.yaml` file

### adding the cronjob to ubuntu

- run `crontab -e`
- add the following line `*/1 * * * * /usr/bin/curl -s "https://moodle.local/admin/cron.php?password=<password>" > /dev/null 2>&1`
- This will run the cronjob every minute

### configuring SSL for an online server

- Before starting Moodle, run `./init-SSL.sh <HOSTNAME>`
  - Example `./init-SSL.sh myMoodle.com`
- Stand up Moodle as above, without adding a local DNS registration
- run the following code in the  docker-compose directory of the folder

``` 
docker compose run certbot \
	certonly --webroot \
	--register-unsafely-without-email --agree-tos \
	--webroot-path=/data/letsencrypt \
	--staging \
	-d <HOSTNAME>
```

- then in the docker-compose directory, run `docker compose restart nginx`
