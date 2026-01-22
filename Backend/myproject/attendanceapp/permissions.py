from rest_framework.permissions import BasePermission

class IsAdminUserOnly(BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_staff
    

    
# is_staff = True → Admin ✅

# is_staff = False → Normal user ❌