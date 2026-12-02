from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate
from rest_framework import status,viewsets
from rest_framework.views import APIView
from django.contrib.auth.models import User
from rest_framework.response import Response
# Create your views here.
from .serializers import LoginSerializer,RegisterSerializer
from rest_framework import viewsets

class RegisterViewSet(viewsets.ModelViewSet):
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer
    queryset=User.objects.all()
class LoginViewSet(APIView):
    permission_classes = [AllowAny]
    serializer_class=LoginSerializer
    def post(self,request):
        serializer=LoginSerializer(data=request.data)
        
        if serializer.is_valid():
            username=serializer.validated_data['username']
            password=serializer.validated_data['password']
            user=authenticate(
                        request,username=username,
                        password=password
                    )
            if user is not None:
                profile = user.userprofile
                return Response({"message":"Login successful",
                                 "username": user.username,
                                 "profile_image": request.build_absolute_uri(
                                 profile.profile_image.url )},
                                status=status.HTTP_200_OK)
            return Response({"message":"Invalid username or password"},
                                status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST
                )



