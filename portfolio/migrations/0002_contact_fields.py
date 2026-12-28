from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('portfolio', '0001_initial'),
    ]

    operations = [
        migrations.RenameField(
            model_name='message',
            old_name='email',
            new_name='contact',
        ),
        migrations.AlterField(
            model_name='message',
            name='contact',
            field=models.CharField(max_length=100, verbose_name='شماره یا آیدی'),
        ),
        migrations.AlterField(
            model_name='message',
            name='budget',
            field=models.CharField(blank=True, max_length=100, verbose_name='بودجه'),
        ),
        migrations.AlterField(
            model_name='message',
            name='full_name',
            field=models.CharField(max_length=100, verbose_name='نام'),
        ),
        migrations.AlterField(
            model_name='message',
            name='project_type',
            field=models.CharField(max_length=100, verbose_name='نوع پروژه'),
        ),
        migrations.AlterField(
            model_name='message',
            name='message',
            field=models.TextField(verbose_name='توضیحات'),
        ),
        migrations.AlterField(
            model_name='message',
            name='date',
            field=models.DateTimeField(auto_now_add=True, verbose_name='تاریخ'),
        ),
        migrations.AlterModelOptions(
            name='message',
            options={'ordering': ['-date']},
        ),
    ]
