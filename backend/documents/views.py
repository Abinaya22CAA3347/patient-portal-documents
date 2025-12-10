import os
from django.http import FileResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Document
from .serializers import DocumentSerializer


@method_decorator(csrf_exempt, name='dispatch')   # simplify for assignment
class DocumentUploadView(APIView):
    def post(self, request):
        file_obj = request.FILES.get('file')

        if not file_obj:
            return Response({"error": "No file uploaded"}, status=status.HTTP_400_BAD_REQUEST)

        if not file_obj.name.lower().endswith('.pdf'):
            return Response({"error": "Only PDF files allowed"}, status=status.HTTP_400_BAD_REQUEST)

        doc = Document.objects.create(
            filename=file_obj.name,
            file=file_obj,
            filesize=file_obj.size
        )

        return Response(
            {"message": "File uploaded successfully", "id": doc.id},
            status=status.HTTP_201_CREATED
        )


class DocumentListView(APIView):
    def get(self, request):
        docs = Document.objects.all().order_by('-created_at')
        serializer = DocumentSerializer(docs, many=True)
        return Response(serializer.data)


class DocumentDownloadView(APIView):
    def get(self, request, pk):
        try:
            doc = Document.objects.get(pk=pk)
        except Document.DoesNotExist:
            return Response({"error": "Document not found"}, status=status.HTTP_404_NOT_FOUND)

        file_handle = doc.file.open('rb')
        response = FileResponse(file_handle, as_attachment=True, filename=doc.filename)
        return response


class DocumentDeleteView(APIView):
    def delete(self, request, pk):
        try:
            doc = Document.objects.get(pk=pk)
        except Document.DoesNotExist:
            return Response({"error": "Document not found"}, status=status.HTTP_404_NOT_FOUND)

        # delete physical file
        if doc.file and os.path.isfile(doc.file.path):
            os.remove(doc.file.path)

        doc.delete()
        return Response({"message": "File deleted successfully"}, status=status.HTTP_200_OK)