# backend/courses/admin.py
from django.contrib import admin
from .models import Course

admin.site.register(Course)

# Customizing the admin interface
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'price', 'is_published', 'created_at')  # Columns shown in admin list
    search_fields = ('title', 'description')  # Enables search bar
    list_filter = ('is_published', 'created_at')  # Filters on the right
    ordering = ('-created_at',)  # Most recent courses first