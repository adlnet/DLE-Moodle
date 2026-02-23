FROM registry1.dso.mil/ironbank/opensource/opennms/horizon:33.0.6 AS rsync-copy

FROM registry1.dso.mil/ironbank/opensource/moodle:5.1
COPY --from=rsync-copy /usr/bin/rsync /usr/bin/rsync

COPY configuration/config.php /var/www/html/config.php

USER root
RUN chown -R php-fpm:root /var/www/html
USER php-fpm

RUN mkdir /tmp/moodle-files \
	&& mkdir /var/www/moodledata/lang \
	&& mkdir /var/www/html/public/auth/jwt \
	&& mkdir /var/www/html/public/local/mass_enroll \
	&& mkdir /var/www/html/public/course/format/flexsections \
	&& mkdir /var/www/html/public/admin/tool/log/store/lanalytics \
	&& mkdir /var/www/html/public/local/learning_analytics \
	&& mkdir /var/www/html/public/theme/boost_union \
	&& mkdir /var/www/html/public/mod/cmi5launch \
	&& mkdir /var/www/html/public/theme/adaptable \
	&& mkdir /var/www/html/public/blocks/socialcomments \
	&& mkdir /var/www/html/public/admin/tool/log/store/xapi \
	&& mkdir -p /var/www/html/public/lib/editor/atto/plugins \
	&& mkdir /var/www/html/public/mod/questionnaire \
	&& mkdir /var/www/html/public/theme/moove \
	&& mkdir /var/www/html/public/admin/tool/mergeusers \
	&& mkdir /var/www/html/public/blocks/rbreport \
	&& mkdir /var/www/html/public/grade/export/checklist \
	&& mkdir /var/www/html/public/admin/tool/certificate \
	&& mkdir /var/www/html/public/blocks/completion_progress \
	&& mkdir /var/www/html/public/mod/coursecertificate \
	&& mkdir /var/www/html/public/mod/checklist \
	&& mkdir /var/www/moodledata/lang/en_us

COPY plug-ins /tmp/moodle-files

# COPY language-packs/en_US.tgz /tmp/moodle-files/
COPY language-packs/en_us.tar /tmp/moodle-files/

RUN	tar -xf /tmp/moodle-files/tool_certificate.tar -C /var/www/html/public/admin/tool/certificate \
	&& tar -xf /tmp/moodle-files/coursecertificate.tar -C /var/www/html/public/mod/coursecertificate \
	&& tar -xzf /tmp/moodle-files/block_sharing_cart.tgz -C /var/www/html/public/blocks \
	&& tar -xzf /tmp/moodle-files/bulkenroll.tgz -C /var/www/html/public/local \
	&& tar -xf /tmp/moodle-files/flexsections.tar -C /var/www/html/public/course/format/flexsections \
	&& tar -xzf /tmp/moodle-files/moodle-jwt-auth.tar.gz --strip-components=1 -C /var/www/html/public/auth/jwt \
	&& tar -xzf /tmp/moodle-files/mass_enroll.tgz -C /var/www/html/public/local/mass_enroll \
	&& tar -xzf /tmp/moodle-files/multiselect.tgz -C /var/www/html/public/user/profile/field \
	&& tar -xf /tmp/moodle-files/en_us.tar -C /var/www/moodledata/lang/en_us \
	&& tar -xzf /tmp/moodle-files/fullscreen.tgz -C /var/www/html/public/lib/editor/atto/plugins/ \
	&& tar -xzf /tmp/moodle-files/benchmark.tgz -C /var/www/html/public/report \
	&& tar -xzf /tmp/moodle-files/adaptable_theme.tgz -C /var/www/html/public/theme/adaptable\
	&& tar -xzf /tmp/moodle-files/questionnaire.tgz -C /var/www/html/public/mod/questionnaire \
	&& tar -xzf /tmp/moodle-files/theme_almondb.tgz -C /var/www/html/public/theme\
	&& tar -xf /tmp/moodle-files/theme_moove.tar -C /var/www/html/public/theme/moove \
	&& tar -xzf /tmp/moodle-files/theme_snap.tgz -C /var/www/html/public/theme \
	&& tar -xf /tmp/moodle-files/rbreport.tar -C /var/www/html/public/blocks/rbreport \
	&& tar -xf /tmp/moodle-files/block_completion.tar -C /var/www/html/public/blocks/completion_progress \
	&& tar -xzf /tmp/moodle-files/customcert.tgz -C /var/www/html/public/mod \
	&& tar -xzf /tmp/moodle-files/custommailing.tgz -C /var/www/html/public/mod/ \
	&& tar -xzf /tmp/moodle-files/othercompleted.tgz -C /var/www/html/public/availability/condition/ \
	&& tar -xzf /tmp/moodle-files/logstore_lanalytics_moodle.tgz -C /var/www/html/public/admin/tool/log/store \
	&& tar -xzf /tmp/moodle-files/local_learning_analytics_moodle.tgz -C /var/www/html/public/local \
	&& tar -xzf /tmp/moodle-files/scheduler.tgz -C /var/www/html/public/mod \
	&& tar -xf /tmp/moodle-files/checklist.tar -C /var/www/html/public/mod/checklist \
	&& tar -xzf /tmp/moodle-files/attendance.tgz -C /var/www/html/public/mod \
	&& tar -xzf /tmp/moodle-files/qml.tgz -C /var/www/html/public/question/format \
	&& tar -xzf /tmp/moodle-files/offlinequiz.tgz -C /var/www/html/public/mod \
	&& tar -xzf /tmp/moodle-files/groups.tgz -C /var/www/html/public/blocks \
	&& tar -xzf /tmp/moodle-files/helpdesk.tgz -C /var/www/html/public/blocks \
	&& tar -xzf /tmp/moodle-files/multichoiceset.tgz -C /var/www/html/public/question/type \
	&& tar -xzf /tmp/moodle-files/coursedates.tgz -C /var/www/html/public/admin/tool \
	&& tar -xzf /tmp/moodle-files/editrolesbycap.tgz -C /var/www/html/public/admin/tool \
	&& tar -xf /tmp/moodle-files/mergeusers.tar -C /var/www/html/public/admin/tool/mergeusers \
	&& tar -xzf /tmp/moodle-files/supporter.tgz -C /var/www/html/public/admin/tool \
	&& tar -xzf /tmp/moodle-files/overviewstats.tgz -C /var/www/html/public/report \
	&& tar -xf /tmp/moodle-files/exportchecklist.tar -C /var/www/html/public/grade/export/checklist \
	&& tar -xzf /tmp/moodle-files/boost_union.tgz -C /var/www/html/public/theme/boost_union \
	&& tar -xzf /tmp/moodle-files/learnr.tgz -C /var/www/html/public/theme \
	&& tar -xzf /tmp/moodle-files/roshnilite.tgz -C /var/www/html/public/theme \
	&& tar -xzf /tmp/moodle-files/autogroup.tgz -C /var/www/html/public/local \
	&& tar -xzf /tmp/moodle-files/cnw_smartcohort.tgz -C /var/www/html/public/local \
	&& tar -xzf /tmp/moodle-files/course_templates.tgz -C /var/www/html/public/local \
	&& tar -xzf /tmp/moodle-files/profilecohort.tgz -C /var/www/html/public/local \
	&& tar -xf /tmp/moodle-files/Moodle-mod_cmi5launch.tar -C /var/www/html/public/mod/cmi5launch \
	&& rm -R /var/www/html/public/mod/cmi5launch/cmi5PHP/tests/keys/travis/privkey.pem \
	&& tar -xzf /tmp/moodle-files/moodle-logstore_xapi.tar.gz -C /var/www/html/public/admin/tool/log/store/xapi \
	&& tar -xzf /tmp/moodle-files/tincanlaunch.tgz --strip-components=1 -C /var/www/html/public/mod \
	&& tar -xzf /tmp/moodle-files/socialcomments.tgz -C /var/www/html/public/blocks/socialcomments \
	&& tar -xzf /tmp/moodle-files/mod_booking.tgz -C /var/www/html/public/mod \
	&& tar -xzf /tmp/moodle-files/wunderbyte_table.tgz -C /var/www/html/public/local \
	&& tar -xzf /tmp/moodle-files/autoenroll.tgz -C /var/www/html/public/enrol/ \
	&& rm -rf /tmp/moodle-files/
        
USER root
RUN chown -R root /var/www/html
USER php-fpm
