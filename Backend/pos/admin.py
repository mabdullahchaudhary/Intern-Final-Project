from django.contrib import admin
from .models import Product, Salesperson, SalesMaster, SalesDetail


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "retail_price", "cost_price")
    search_fields = ("name", "code")


@admin.register(Salesperson)
class SalespersonAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "entered_date")
    search_fields = ("name", "code")


class SalesDetailInline(admin.TabularInline):
    model = SalesDetail
    extra = 1


@admin.register(SalesMaster)
class SalesMasterAdmin(admin.ModelAdmin):
    list_display = ("id", "salesperson", "total", "sale_date")
    list_filter = ("sale_date", "salesperson")
    inlines = [SalesDetailInline]


@admin.register(SalesDetail)
class SalesDetailAdmin(admin.ModelAdmin):
    list_display = ("sale", "product", "quantity", "retail_price", "discount")
