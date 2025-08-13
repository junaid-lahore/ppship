from django.shortcuts import render

# Home page
def index(request):
    return render(request, 'index.html')

# About page
def about(request):
    return render(request, 'about.html')

# Contact page
def contact(request):
    return render(request, 'contact.html')

# Courses page
def courses(request):
    return render(request, 'courses.html')

# Login page
def login_view(request):
    return render(request, 'login.html')

# Signup page
def signup_view(request):
    return render(request, 'signup.html')



