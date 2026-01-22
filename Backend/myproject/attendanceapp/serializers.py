from rest_framework import serializers
from .models import Intern, Attendance
from django.utils import timezone

class InternSerializer(serializers.ModelSerializer):
    class Meta:
        model = Intern
        fields = '__all__'

class AttendanceSerializer(serializers.ModelSerializer):
    intern_name = serializers.ReadOnlyField(source='intern.name')
    intern_email = serializers.EmailField(source='intern.email', read_only=True)
    user_email = serializers.EmailField(source='user.email', read_only=True)
    marked_time = serializers.SerializerMethodField()

    class Meta:
        model = Attendance
        fields = [
            'id',
            'intern',
            'intern_name',
            'intern_email',
            'status',
            'date',
            'marked_time',
            'user_email'
        ]
        extra_kwargs = {
            'user': {'read_only': True},
        }

    def get_marked_time(self, obj):   # ✅ CORRECT PLACE
        local_time = timezone.localtime(obj.marked_time)
        return local_time.strftime("%H:%M:%S")
