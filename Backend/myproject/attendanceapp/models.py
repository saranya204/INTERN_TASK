from django.db import models
from django.contrib.auth.models import User
from datetime import datetime
from django.utils import timezone

class Intern(models.Model):

    ROLE_CHOICES = [
        ('Frontend', 'Frontend Developer'),
        ('Backend', 'Backend Developer'),
        ('Fullstack', 'Full Stack Developer'),
        ('UIUX', 'UI / UX Designer'),
        ('DataScience', 'Data Scientist'),
        ('ML', 'Machine Learning Engineer'),
        ('AI', 'AI Engineer'),
        ('DevOps', 'DevOps Engineer'),
        ('QA', 'QA / Tester'),
        ('Mobile', 'Mobile App Developer'),
        ('Intern', 'Intern'),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=100)
    date_of_joining = models.DateField()
    role = models.CharField(
        max_length=30,
        choices=ROLE_CHOICES
    )

    def __str__(self):
        return self.name


class Attendance(models.Model):
    intern = models.ForeignKey(Intern, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    status = models.CharField(max_length=10)
    date = models.DateField()
    marked_time = models.DateTimeField(default=timezone.now)

    class Meta:
        unique_together = ('intern', 'date')  # KEY LINE

    def __str__(self):
        return f"{self.intern.email} - {self.date}"
