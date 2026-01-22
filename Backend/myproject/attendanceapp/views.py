from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Intern, Attendance
from .serializers import InternSerializer, AttendanceSerializer
from django.shortcuts import get_object_or_404
from rest_framework import status
from django.http import HttpResponse
import csv
from django.utils import timezone
from .permissions import IsAdminUserOnly


# ----------------------------
# Download Attendance CSV
# ----------------------------
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def download_attendance(request):
    intern_id = request.GET.get('intern_id')  # Get optional filter
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="attendance.csv"'

    writer = csv.writer(response)
    writer.writerow(['Intern', 'Date', 'Status', 'Marked By', 'Role', 'Email'])

    if intern_id:
        attendance_records = Attendance.objects.filter(intern__id=intern_id).order_by('-date')
    else:
        attendance_records = Attendance.objects.all().order_by('-date')

    for a in attendance_records:
        writer.writerow([
            a.intern.name,
            a.date,
            a.status,
            a.user.email,
            a.intern.role,
            a.intern.email
        ])

    return response

# ----------------------------
# Create Intern
# ----------------------------
@api_view(['POST'])
@permission_classes([IsAuthenticated,IsAdminUserOnly])
def create_intern(request):
    serializer = InternSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

@api_view(["GET"])
def role_list(request):
    roles = [choice[0] for choice in Intern.ROLE_CHOICES]
    return Response(roles)


# ----------------------------
# List All Interns
# ----------------------------
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def intern_list(request):
    interns = Intern.objects.all()
    serializer = InternSerializer(interns, many=True)
    return Response(serializer.data)

# ----------------------------
# Mark Attendance
# ----------------------------
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def mark_attendance(request):
    date = request.data.get('date')
    status_value = request.data.get('status')

    if not date or not status_value:
        return Response(
            {"error": "Date and status are required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # ✅ Get intern using logged-in user email
    try:
        intern = Intern.objects.get(email=request.user.email)
    except Intern.DoesNotExist:
        return Response(
            {"error": "Intern not found for this user"},
            status=status.HTTP_400_BAD_REQUEST
        )

    # ✅ Already marked check
    if Attendance.objects.filter(intern=intern, date=date).exists():
        return Response(
            {"error": "Attendance already marked for today"},
            status=status.HTTP_400_BAD_REQUEST
        )

    Attendance.objects.create(
        intern=intern,
        user=request.user,
        date=date,
        status=status_value,
        marked_time=timezone.now()
    )

    return Response(
        {"message": "Attendance marked successfully"},
        status=status.HTTP_201_CREATED
    )
# ----------------------------
# UPDATE INTERN
# ----------------------------
@api_view(['PUT'])
@permission_classes([IsAuthenticated,IsAdminUserOnly])
def update_intern(request, pk):
    try:
        intern = Intern.objects.get(id=pk)
    except Intern.DoesNotExist:
        return Response({"error": "Intern not found"}, status=404)

    serializer = InternSerializer(intern, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Intern updated successfully", "data": serializer.data},
            status=200
        )
    return Response(serializer.errors, status=400)

# ----------------------------
# DELETE INTERN
# ----------------------------
@api_view(['DELETE'])
@permission_classes([IsAuthenticated,IsAdminUserOnly])
def delete_intern(request, pk):
    try:
        intern = Intern.objects.get(id=pk)
    except Intern.DoesNotExist:
        return Response({"error": "Intern not found"}, status=404)

    intern.delete()
    return Response({"message": "Intern deleted successfully"}, status=200)

# ----------------------------------------------------------------------------------------------------------------------------------

# ----------------------------
# Attendance History
# ----------------------------
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def attendance_history(request):
    records = Attendance.objects.select_related(
        'intern', 'user'
    ).order_by('-date')

    serializer = AttendanceSerializer(records, many=True)
    return Response(serializer.data)

# ----------------------------
# Delete Attendance
# ----------------------------
@api_view(['DELETE'])
@permission_classes([IsAuthenticated,IsAdminUserOnly])
def delete_attendance(request, pk):
    attendance = get_object_or_404(Attendance, pk=pk)
    attendance.delete()
    return Response(
        {"message": "Attendance deleted successfully"},
        status=status.HTTP_204_NO_CONTENT
    )
