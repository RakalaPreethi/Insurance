from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'last_name', 'role', 'password']
        
        

    def create(self, validated_data):
        username = validated_data.get('username') or validated_data.get('email')
        validated_data['email'] = validated_data['email'].lower().strip()
        validated_data['username'] = username
        password = validated_data.pop('password')  # remove password
        user = User.objects.create_user(**validated_data)  # create user with remaining fields
        user.set_password(password)  # hash and set password
        user.save()
        return user