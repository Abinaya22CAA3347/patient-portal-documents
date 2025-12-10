from django.urls import path
from .views import (
    DocumentUploadView,
    DocumentListView,
    DocumentDownloadView,
    DocumentDeleteView
)

urlpatterns = [
    path('documents/upload', DocumentUploadView.as_view(), name='upload_document'),
    path('documents', DocumentListView.as_view(), name='list_documents'),
    path('documents/<int:pk>', DocumentDownloadView.as_view(), name='download_document'),
    path('documents/<int:pk>/delete', DocumentDeleteView.as_view(), name='delete_document'),
]