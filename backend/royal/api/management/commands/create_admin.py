from django.core.management.base import BaseCommand, CommandError
from royal.api.models import User
import getpass

class Command(BaseCommand):
    help = "Creates an administrator user with is_superuser=True"

    def add_arguments(self, parser):
        parser.add_argument(
            '--email',
            type=str,
            help="The email address of the admin user",
        )
        parser.add_argument(
            '--username',
            type=str,
            help="The username",
        )
        parser.add_argument(
            '--password',
            type=str,
            help="The password of the admin user",
        )

    def handle(self, *args, **options):
        # Ask for email if not provided
        email = options.get('email')
        if not email:
            email = input("Enter email address: ").strip()
            if not email:
                raise CommandError("Email address is required.")

        # Check if user already exists
        if User.objects.filter(email=email).exists():
            raise CommandError(f"A user with email '{email}' already exists.")

        # Ask for username if not provided
        username = options.get('username')
        if not username:
            username = input("Enter username: ").strip()
            if not username:
                raise CommandError("Username is required.")

        # Ask for password if not provided
        password = options.get('password')
        if not password:
            password = getpass.getpass("Enter password: ")
            if not password:
                raise CommandError("Password is required.")

            password_confirm = getpass.getpass("Confirm password: ")
            if password != password_confirm:
                raise CommandError("Passwords do not match.")

        # Create admin user
        try:
            user = User.objects.create_user(email=email, password=password)
            user.username = username
            user.is_superuser = True
            user.save()
            self.stdout.write(
                self.style.SUCCESS(
                    f"✓ Admin user created successfully!\n"
                    f"  Email: {email}\n"
                    f"  Username: {username}\n"
                    f"  is_superuser: {user.is_superuser}"
                )
            )
        except Exception as e:
            raise CommandError(f"Error creating user: {str(e)}")
