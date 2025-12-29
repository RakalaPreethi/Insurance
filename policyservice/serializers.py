
from rest_framework import serializers
from .models import Policy, CustomerPolicy

class AutoPolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = Policy
        fields = '__all__'




from rest_framework import serializers
from .models import CustomerPolicy

from django.utils.timezone import now
from rest_framework import serializers
from .models import CustomerPolicy

from django.utils.timezone import now
from rest_framework import serializers
from .models import CustomerPolicy

class CustomerPolicySerializer(serializers.ModelSerializer):
    policy_name = serializers.CharField(source="policy.name", read_only=True)
    policy_type = serializers.CharField(source="policy.policy_type", read_only=True)
    base_premium = serializers.DecimalField(
        source="policy.base_premium",
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = CustomerPolicy
        fields = [
            "id",
            "policy",
            "start_date",
            "end_date",
            "is_active",
            "policy_name",
            "policy_type",
            "base_premium",
        ]
        read_only_fields = ["id", "start_date", "end_date", "is_active"]

    def validate(self, attrs):
        user = self.context["request"].user
        new_policy = attrs.get("policy")

        if CustomerPolicy.objects.filter(
            user=user,
            policy=new_policy,
            is_active=True
        ).exists():
            raise serializers.ValidationError(
                "You already have this policy active."
            )

        return attrs

    def create(self, validated_data):
        user = self.context["request"].user

        # Close existing active policy (if different)
        active_policy = CustomerPolicy.objects.filter(
            user=user,
            is_active=True
        ).first()

        if active_policy:
            active_policy.is_active = False
            active_policy.end_date = now().date()
            active_policy.save()

        validated_data["user"] = user
        validated_data["is_active"] = True
        validated_data["end_date"] = None

        return super().create(validated_data)

