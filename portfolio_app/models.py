
from django.db import models


class Project(models.Model):

    title = models.CharField(max_length=100)

    description = models.TextField()

    technology = models.CharField(max_length=200)

    github_link = models.URLField()

    def __str__(self):
        return self.title


class ContactMessage(models.Model):

    name = models.CharField(max_length=100)

    email = models.EmailField()

    subject = models.CharField(max_length=200)

    message = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} - {self.subject}"
