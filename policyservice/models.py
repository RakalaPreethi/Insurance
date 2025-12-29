from django.db import models

from InsuranceMain import settings

class Policy(models.Model): 
    POLICY_TYPES = [ ('basic', 'Basic'), 
                    ('standard', 'Standard'), 
                    ('premium', 'Premium'), ]
    name = models.CharField(max_length=100)                  # column: name
    policy_type = models.CharField(max_length=20, choices=POLICY_TYPES)  # policy_type
    description = models.TextField()                         # description
    base_premium = models.DecimalField(max_digits=10, decimal_places=2) # base_premium

    liability = models.BooleanField(default=True)            # liability
    collision = models.BooleanField(default=False)           # collision
    collision_deductible = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)

    comprehensive = models.BooleanField(default=False)       # comprehensive
    comprehensive_deductible = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)



class CustomerPolicy(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    policy = models.ForeignKey(Policy, on_delete=models.CASCADE)
    start_date = models.DateField(auto_now_add=True)
    end_date = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
