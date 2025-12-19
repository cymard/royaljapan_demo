from royal.api.models import User


def create_normal_user(*, email: str, password: str, username: str = "") -> User:
    """
    Creates a normal user (non-superuser) with the given email, password, and optional username.
    
    Args:
        email: The email address of the user (required)
        password: The password for the user (required)
        username: The username for the user (optional, defaults to empty string)
    
    Returns:
        User: The created user instance
    
    Raises:
        ValueError: If email is not provided
        django.db.IntegrityError: If a user with the same email already exists
    """
    user = User.objects.create_user(
        email=email,
        password=password,
    )
    user.username = username
    user.is_superuser = False
    user.save()
    return user

