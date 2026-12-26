#!/bin/sh

echo "Making migrations and migrating the database."
python manage.py makemigrations --noinput
python manage.py migrate --noinput
python manage.py shell -c "from django.contrib.auth.models import User; User.objects.filter(username='root').exists() or User.objects.create_superuser('root', 'admin@bestcars.com', 'Admin1234!'); from djangoapp.models import CarMake; from djangoapp.populate import initiate; CarMake.objects.count() == 0 and initiate()"
python manage.py collectstatic --noinput
exec "$@"
