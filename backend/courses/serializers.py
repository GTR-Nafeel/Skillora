# backend/courses/serializers.py
from rest_framework import serializers
from .models import Course
from dj_rest_auth.registration.serializers import RegisterSerializer

class CourseSerializer(serializers.ModelSerializer):
    thumbnail = serializers.ImageField(use_url=True)
    video = serializers.FileField(use_url=True)
    class Meta:
        model = Course
        fields = '__all__'

class CustomRegisterSerializer(RegisterSerializer):
    def save(self, request):
        print("CustomRegisterSerializer: Saving user with data:", self.validated_data)
        user = super().save(request)
        # Add any custom logic here if needed
        print("CustomRegisterSerializer: User saved successfully:", user)
        return user
