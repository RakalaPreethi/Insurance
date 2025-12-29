from django.urls import path

from Authentication.views import registration_view, logout_view, login_view, admin_login_view

urlpatterns = [
    path('login/', login_view, name='login'),
    path('register/', registration_view, name='register'),
    path('logout/', logout_view, name='logout'),
    path('admin-login/', admin_login_view, name='admin_login'),
    
]