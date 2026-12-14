
from django.contrib import messages
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.shortcuts import get_object_or_404, redirect, render

from .models import ContactMessage, Project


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


def contact(request):

    if request.method == 'POST':

        name = request.POST.get('name', '').strip()
        email = request.POST.get('email', '').strip()
        subject = request.POST.get('subject', '').strip()
        message = request.POST.get('message', '').strip()

        if not all([name, email, subject, message]):
            messages.error(request, 'Please fill in all fields.')
            return redirect('/#contact')

        try:
            validate_email(email)
        except ValidationError:
            messages.error(request, 'Please enter a valid email address.')
            return redirect('/#contact')

        ContactMessage.objects.create(
            name=name,
            email=email,
            subject=subject,
            message=message
        )

        messages.success(
            request,
            'Your message has been sent successfully!'
        )

        return redirect('/#contact')

    return redirect('/#contact')
