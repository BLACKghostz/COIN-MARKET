from rest_framework.decorators import api_view
from rest_framework import status
from rest_framework.response import Response
from django.contrib.auth.hashers import check_password

from .models import User
from .serializer import UserSerializer


@api_view(['GET'])
def home(request):
    return Response({
        'message': 'Crypto backend API',
        'endpoints': {
            'signup': '/signup/',
            'login': '/login/',
            'admin': '/admin/',
        },
    })


@api_view(['POST'])
def signup(request):
    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def login(request):
    email = request.data.get('email')
    password = request.data.get('password')

    if not isinstance(email, str) or not email or not isinstance(password, str) or not password:
        return Response(
            {'error': 'Invalid email or password'},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    matching_users = list(User.objects.filter(email__iexact=email)[:2])
    if len(matching_users) == 1 and check_password(password, matching_users[0].password):
        user = matching_users[0]
        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)
    return Response(
        {'error': 'Invalid email or password'},
        status=status.HTTP_401_UNAUTHORIZED,
    )