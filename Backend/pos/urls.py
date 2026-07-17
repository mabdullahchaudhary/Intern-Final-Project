from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, SalespersonViewSet, SalesMasterViewSet

router = DefaultRouter()
router.register(r"products", ProductViewSet)
router.register(r"salespersons", SalespersonViewSet)
router.register(r"sales", SalesMasterViewSet)

urlpatterns = [
    path("api/", include(router.urls)),
]
