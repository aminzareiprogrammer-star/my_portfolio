from django.db import models


class Message(models.Model):
    full_name = models.CharField("نام", max_length=100)
    contact = models.CharField("شماره یا آیدی", max_length=100)
    project_type = models.CharField("نوع پروژه", max_length=100)
    budget = models.CharField("بودجه", max_length=100, blank=True)
    message = models.TextField("توضیحات")
    date = models.DateTimeField("تاریخ", auto_now_add=True)

    class Meta:
        ordering = ["-date"]

    def __str__(self):
        return f"{self.full_name} - {self.project_type}"
