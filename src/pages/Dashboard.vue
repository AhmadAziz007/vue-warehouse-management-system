<template>
  <main class="c-main">
    <div class="container-fluid">
      <div class="fade-in">

        <!-- DASHBOARD SUMMARY -->
        <div class="row">
          <div class="col-md-4">
            <div class="card border-0 rounded-3 shadow border-top-info mb-4">
              <div class="card-header">
                <span class="font-weight-bold"><i class="bi bi-box"></i> TOTAL PRODUCTS</span>
              </div>
              <div class="card-body">
                <h4 class="fw-bold">{{ dashboard.total_products }}</h4>
              </div>
            </div>
          </div>

          <div class="col-md-4">
            <div class="card border-0 rounded-3 shadow border-top-success mb-4">
              <div class="card-header">
                <span class="font-weight-bold"><i class="bi bi-archive"></i> TOTAL STOCK</span>
              </div>
              <div class="card-body">
                <h4 class="fw-bold">{{ dashboard.total_stock }}</h4>
              </div>
            </div>
          </div>
        </div>

        <!-- STOCK LIMIT -->
        <div class="row">
          <div class="col-md-12">
            <div class="card border-0 rounded-3 shadow border-top-danger">
              <div class="card-header">
                <span class="font-weight-bold"><i class="bi bi-exclamation-triangle"></i> PRODUCT STOCK LIMIT</span>
              </div>
              <div class="card-body">
                <div v-if="dashboard.products_limit_stock.length > 0">
                  <ol class="list-group list-group-numbered">
                    <li
                        v-for="product in dashboard.products_limit_stock"
                        :key="product.id"
                        class="list-group-item d-flex justify-content-between align-items-start"
                    >
                      <div class="ms-2 me-auto">
                        <div class="fw-bold">{{ product.title }}</div>
                        <small>{{ product.barcode }}</small>
                      </div>
                      <span class="badge bg-danger rounded-pill">{{ product.stock }}</span>
                    </li>
                  </ol>
                </div>
                <div v-else class="alert alert-danger border-0 shadow rounded-3">
                  Data Tidak Tersedia!
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </main>
</template>

<script lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import { Product } from "@/models/product";
import { DashboardResponse } from "@/models/response/DashboardResponse";

export default {
  name: "App",

  setup() {
    const dashboard = ref<{
      total_products: number;
      total_stock: number;
      products_limit_stock: Product[];
    }>({
      total_products: 0,
      total_stock: 0,
      products_limit_stock: []
    });

    const fetchDashboard = async () => {
      try {
        const response = await axios.get<DashboardResponse>("");
        dashboard.value = response.data.data;
      } catch (err) {
        console.error("Error fetching dashboard:", err);
      }
    };

    onMounted(fetchDashboard);

    return {
      dashboard
    };
  }
};
</script>

