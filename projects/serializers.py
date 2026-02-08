from rest_framework import serializers
from .models import Project

class ProjectSerializer(serializers.ModelSerializer):
    tags_list = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'tags', 'tags_list', 'link']

    def get_tags_list(self, obj):
        return obj.get_tags_list()
