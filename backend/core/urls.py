# backend/core/urls.py
from django.contrib import admin
from django.urls import path, include
from . import views
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse
from .views import password_validate_api

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/courses/', include('courses.urls')),  
    path('', lambda request: HttpResponse("Homepage is alive!"), name='home'),
    path('api/auth/', include('dj_rest_auth.urls')),
    path('api/auth/registration/', include('dj_rest_auth.registration.urls')),
    path('accounts/', include('allauth.urls')),
     path('api/password/validate/', password_validate_api, name='password-validate'),

    # Password validation API
    path('api/password/validate/', password_validate_api),
]   
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)