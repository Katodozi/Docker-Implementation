from django.urls import path
from .views import create_note, get_notes, delete_note

urlpatterns = [
    path('notes/', get_notes),
    path('notes/create/', create_note),
    path('notes/delete/<str:id>/', delete_note),
]