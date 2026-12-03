from rest_framework.parsers import MultiPartParser,FormParser
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
# Create your views here.
from .serializers import LoginSerializer,RegisterSerializer


class RegisterViewSet(APIView):
    parser_classes=[MultiPartParser,FormParser]
    def post(self,request):
        serializer=RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                "message":"Registration successful"
            },status=status.HTTP_201_CREATED)    
        return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST)    
class LoginViewSet(APIView):
    
    def post(self,request):
        serializer=LoginSerializer(data=request.data)
        
        if serializer.is_valid():
            user=serializer.validated_data['user']
            image_url=None
            if user.profile_image:
                image_url=request.build_absolute_url(
                    user.profile_image.url
                )
                
                return Response({"message":"Login successful",
                                 "username": user.username,
                                 "email":user.email,
                                 "profile_image": image_url },
                                status=status.HTTP_200_OK)
            
            return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST
                )



