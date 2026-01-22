from django.urls import path
from .views import create_intern, intern_list, mark_attendance, attendance_history,delete_attendance,download_attendance, update_intern,delete_intern,role_list

urlpatterns = [
    path('intern/create/', create_intern),
    path('intern/update/<int:pk>/', update_intern),# PUT
    path('intern/delete/<int:pk>/', delete_intern),# DELETE
    path('interns/', intern_list),
    path("roles/", role_list),
    path('attendance/mark/', mark_attendance),
    path('attendance/history/', attendance_history),
    path('attendance/delete/<int:pk>/', delete_attendance),
    path('attendance/download/', download_attendance),

]
