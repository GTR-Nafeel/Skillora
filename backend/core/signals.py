from django.contrib.auth.models import User
from django.db.models.signals import post_migrate
from django.dispatch import receiver

@receiver(post_migrate)
def create_admin_user(sender, **kwargs):
    username = 'nafeel'
    password = 'admin123'
    email = 'nafeel@example.com'

    if not User.objects.filter(username=username).exists():
        User.objects.create_superuser(username=username, password=password, email=email)
        print(f"✅ Superuser '{username}' created.")
    else:
        print(f"⚠️ Superuser '{username}' already exists.")
