from django.shortcuts import render
from policyservice.models import Policy, CustomerPolicy
from policyservice.serializers import AutoPolicySerializer, CustomerPolicySerializer
from rest_framework import generics, permissions
from policyservice.permissions import IsAdminOrReadOnly 



class AutoPolicyListCreateView(generics.ListCreateAPIView):
    queryset = Policy.objects.all()
    serializer_class = AutoPolicySerializer
    permission_classes = [IsAdminOrReadOnly]


class AutoPolicyDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Policy.objects.all()
    serializer_class = AutoPolicySerializer
    permission_classes = [IsAdminOrReadOnly]


class CustomerPolicyListCreateView(generics.ListCreateAPIView):
    serializer_class = CustomerPolicySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CustomerPolicy.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

