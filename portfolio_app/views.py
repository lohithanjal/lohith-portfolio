
from django.shortcuts import get_object_or_404, render

from .models import Project


def home(request):
    projects = Project.objects.all()

    return render(request, 'portfolio_app/home.html', {
        'projects': projects
    })


def about(request):
    return render(request, 'portfolio_app/about.html')


def project_detail(request, pk):
    project = get_object_or_404(Project, pk=pk)

    return render(request, 'portfolio_app/project_detail.html', {
        'project': project
    })
