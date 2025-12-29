from django.contrib import admin
from .models import Policy, CustomerPolicy


# Register your models here.
admin.site.register(Policy)
admin.site.register(CustomerPolicy)