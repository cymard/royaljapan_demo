from django.core.management.base import BaseCommand, CommandError
from royal.api.models import User
from royal.api.services.user_service import create_normal_user


class Command(BaseCommand):
    help = "Seeds the database with normal users (non-superusers)"

    def add_arguments(self, parser):
        parser.add_argument(
            '--count',
            type=int,
            default=10,
            help="Number of users to create (default: 10)",
        )
        parser.add_argument(
            '--password',
            type=str,
            default='password123',
            help="Password for all users (default: password123)",
        )

    def handle(self, *args, **options):
        count = options.get('count', 10)
        password = options.get('password', 'password123')

        # List of different names for users
        names = [
            {'first': 'Alice', 'last': 'Johnson'},
            {'first': 'Bob', 'last': 'Smith'},
            {'first': 'Charlie', 'last': 'Brown'},
            {'first': 'Diana', 'last': 'Williams'},
            {'first': 'Ethan', 'last': 'Davis'},
            {'first': 'Fiona', 'last': 'Miller'},
            {'first': 'George', 'last': 'Wilson'},
            {'first': 'Hannah', 'last': 'Moore'},
            {'first': 'Isaac', 'last': 'Taylor'},
            {'first': 'Julia', 'last': 'Anderson'},
            {'first': 'Kevin', 'last': 'Thomas'},
            {'first': 'Laura', 'last': 'Jackson'},
            {'first': 'Michael', 'last': 'White'},
            {'first': 'Nancy', 'last': 'Harris'},
            {'first': 'Oliver', 'last': 'Martin'},
        ]

        created_count = 0
        skipped_count = 0

        for i in range(count):
            if i < len(names):
                name = names[i]
                first_name = name['first']
                last_name = name['last']
                username = f"{first_name.lower()}{last_name.lower()}"
                email = f"{first_name.lower()}.{last_name.lower()}@example.com"
            else:
                # If we need more users than names, generate generic ones
                username = f"user{i+1}"
                email = f"user{i+1}@example.com"
                first_name = f"User{i+1}"
                last_name = "Test"

            # Check if user already exists
            if User.objects.filter(email=email).exists():
                self.stdout.write(
                    self.style.WARNING(f"User with email '{email}' already exists. Skipping...")
                )
                skipped_count += 1
                continue

            try:
                user = create_normal_user(
                    email=email,
                    password=password,
                    username=username
                )
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(
                        f"✓ Created user {created_count}: {username} ({email})"
                    )
                )
            except Exception as e:
                self.stdout.write(
                    self.style.ERROR(f"Error creating user {username}: {str(e)}")
                )
                skipped_count += 1

        # Summary
        self.stdout.write(
            self.style.SUCCESS(
                f"\n{'='*50}\n"
                f"Seed completed!\n"
                f"  Created: {created_count} users\n"
                f"  Skipped: {skipped_count} users\n"
                f"  Total requested: {count}\n"
                f"{'='*50}"
            )
        )

