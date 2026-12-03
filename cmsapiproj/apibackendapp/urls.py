from django.urls import path

from .views import RegisterViewSet, LoginViewSet


urlpatterns = [
    path('register/', RegisterViewSet.as_view()),     
    path('login/', LoginViewSet.as_view()),
    
]