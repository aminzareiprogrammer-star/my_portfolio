from django.contrib import admin
from .models import Message


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("full_name", "contact", "project_type", "budget", "date")
    list_filter = ("project_type", "date")
    search_fields = ("full_name", "contact", "message")
