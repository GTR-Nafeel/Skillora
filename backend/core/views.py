from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def password_validate_api(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            password = data.get('password', '')
            validate_password(password)
            return JsonResponse({"valid": True})
        except ValidationError as e:
            return JsonResponse({"valid": False, "errors": e.messages}, status=400)
    return JsonResponse({"error": "Invalid request"}, status=405)
