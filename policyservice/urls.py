from django.urls import path
from policyservice.views import AutoPolicyListCreateView, AutoPolicyDetailView, CustomerPolicyListCreateView


urlpatterns = [
    path('auto-policies/', AutoPolicyListCreateView.as_view(), name='auto-policy-list'),
    path('auto-policies/<int:pk>/', AutoPolicyDetailView.as_view(), name='auto-policy-detail'),
    path("customer-policies/", CustomerPolicyListCreateView.as_view(), name="customer-policy-list"),
]
