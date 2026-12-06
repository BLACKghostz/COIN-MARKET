from django.test import TestCase
from django.contrib.auth.hashers import make_password
from rest_framework.test import APIClient
from unittest.mock import patch

from .models import User


class AuthenticationTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_home_returns_api_endpoint_information(self):
        response = self.client.get('/')

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['message'], 'Crypto backend API')

    def test_signup_and_email_login(self):
        signup_response = self.client.post('/signup/', {
            'username': 'alice',
            'email': 'alice@example.com',
            'password': 'strong-password',
        }, format='json')

        self.assertEqual(signup_response.status_code, 201)

        login_response = self.client.post('/login/', {
            'email': 'ALICE@example.com',
            'password': 'strong-password',
        }, format='json')

        self.assertEqual(login_response.status_code, 200)
        self.assertEqual(login_response.data['username'], 'alice')

    def test_login_rejects_wrong_password(self):
        self.client.post('/signup/', {
            'username': 'alice',
            'email': 'alice@example.com',
            'password': 'strong-password',
        }, format='json')

        response = self.client.post('/login/', {
            'email': 'alice@example.com',
            'password': 'wrong-password',
        }, format='json')

        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.data, {'error': 'Invalid email or password'})

    def test_login_rejects_unknown_email(self):
        response = self.client.post('/login/', {
            'email': 'unknown@example.com',
            'password': 'strong-password',
        }, format='json')

        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.data, {'error': 'Invalid email or password'})

    def test_login_rejects_missing_fields(self):
        response = self.client.post('/login/', {'email': 'alice@example.com'}, format='json')

        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.data, {'error': 'Invalid email or password'})

    def test_login_rejects_duplicate_case_insensitive_email_matches(self):
        user = User(username='alice', email='alice@example.com', password=make_password('secret'))
        with patch('coin_backend.views.User.objects.filter', return_value=[user, user]):
            response = self.client.post('/login/', {
                'email': 'alice@example.com',
                'password': 'secret',
            }, format='json')

        self.assertEqual(response.status_code, 401)
        self.assertEqual(response.data, {'error': 'Invalid email or password'})
