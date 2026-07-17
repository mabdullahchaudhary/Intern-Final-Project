from rest_framework import serializers
from .models import Product, Salesperson, SalesMaster, SalesDetail


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"


class SalespersonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Salesperson
        fields = "__all__"


class SalesDetailSerializer(serializers.ModelSerializer):
    product_name = serializers.ReadOnlyField(source="product.name")

    class Meta:
        model = SalesDetail
        fields = [
            "id",
            "product",
            "product_name",
            "quantity",
            "retail_price",
            "discount",
        ]


class SalesMasterSerializer(serializers.ModelSerializer):
    details = SalesDetailSerializer(many=True)
    salesperson_name = serializers.ReadOnlyField(source="salesperson.name")

    class Meta:
        model = SalesMaster
        fields = [
            "id",
            "salesperson",
            "salesperson_name",
            "total",
            "sale_date",
            "updated_at",
            "is_edited",
            "details",
        ]

    def create(self, validated_data):
        details_data = validated_data.pop("details")
        sale = SalesMaster.objects.create(**validated_data)

        for detail_data in details_data:
            SalesDetail.objects.create(sale=sale, **detail_data)

        return sale
