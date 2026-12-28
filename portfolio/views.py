from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_POST

from .models import Message


def home(request):
    return render(request, 'portfolio/index.html')


@require_POST
def contact(request):
    full_name = request.POST.get('fname', '').strip()
    contact_info = request.POST.get('fphone', '').strip()
    project_type = request.POST.get('ftype', '').strip()
    budget = request.POST.get('fbudget', '').strip()
    text = request.POST.get('fmsg', '').strip()

    if not (full_name and contact_info and text):
        return JsonResponse(
            {'ok': False, 'error': 'لطفاً نام، شماره تماس و توضیحات را وارد کنید.'},
            status=400,
        )

    Message.objects.create(
        full_name=full_name[:100],
        contact=contact_info[:100],
        project_type=project_type[:100],
        budget=budget[:100],
        message=text[:5000],
    )
    return JsonResponse({'ok': True})
