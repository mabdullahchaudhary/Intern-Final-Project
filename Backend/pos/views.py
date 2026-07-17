from rest_framework import viewsets, filters
from .models import Product, Salesperson, SalesMaster
from .serializers import ProductSerializer, SalespersonSerializer, SalesMasterSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by("-creation_date")
    serializer_class = ProductSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["name", "code"]


class SalespersonViewSet(viewsets.ModelViewSet):
    queryset = Salesperson.objects.all().order_by("name")
    serializer_class = SalespersonSerializer


class SalesMasterViewSet(viewsets.ModelViewSet):
    queryset = SalesMaster.objects.all().order_by("-sale_date")
    serializer_class = SalesMasterSerializer
