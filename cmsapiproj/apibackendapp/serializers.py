from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserProfile
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    profile_image=serializers.ImageField(write_only=True)
    class Meta:
        model = User
        fields = ['username','email','password','profile_image']
    def create(self, validated_data):
        profile_image = validated_data.pop('profile_image')
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        UserProfile.objects.create(
        user=user,
        profile_image=profile_image
    )

    
        return user
    def validate_username(self,value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "Username already exists"
            )
        return value
    def validate_email(self,value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError(
                "Email already exists"
            )
        return value
class LoginSerializer(serializers.Serializer):
    username=serializers.CharField()
    password=serializers.CharField(write_only=True)

    
       






  
