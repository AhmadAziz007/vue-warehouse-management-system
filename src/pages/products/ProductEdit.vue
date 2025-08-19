<template>
  <form @submit.prevent="submit">
    <h1 class="h3 mb-3 fw-normal">Edit Product</h1>

    <div class="mb-3">
      <label for="title" class="form-label">Title</label>
      <input v-model="formData.title" type="text" class="form-control" id="title" required>
    </div>

    <div class="mb-3">
      <label for="stock" class="form-label">Stock</label>
      <input v-model.number="formData.stock" type="number" class="form-control" id="stock" min="0" required>
    </div>

    <div class="mb-3">
      <label for="location" class="form-label">Location</label>
      <input v-model="formData.location" type="text" class="form-control" id="location" required>
    </div>

    <div class="mb-3">
      <label for="price" class="form-label">Price</label>
      <input v-model.number="formData.price" type="number" class="form-control" id="price" min="0" required>
    </div>

    <div class="mb-3">
      <label for="sell_price" class="form-label">Sell Price</label>
      <input v-model.number="formData.sell_price" type="number" class="form-control" id="sell_price" min="0" required>
    </div>

    <button type="submit" class="btn btn-primary" :disabled="isLoading">
      {{ isLoading ? "Saving..." : "Save" }}
    </button>
  </form>
</template>

<script lang="ts">
import { reactive, ref, onMounted } from "vue";
import axios from "axios";
import { useRoute, useRouter } from "vue-router";
import { Product } from "@/models/product";

export default {
  name: "ProductEdit",
  setup() {
    const router = useRouter();
    const route = useRoute();
    const isLoading = ref(false);

    const formData = reactive({
      title: "",
      stock: 0,
      location: "",
      price: 0,
      sell_price: 0
    });

    onMounted(async () => {
      try {
        const id = route.params.id;
        const { data } = await axios.get<Product>(`products/${id}`);
        formData.title = data.title;
        formData.stock = data.stock;
        formData.location = data.location;
        formData.price = data.price;
        formData.sell_price = data.sell_price;
      } catch (error) {
        console.error("Error loading product:", error);
        alert("Failed to load product.");
      }
    });

    const submit = async () => {
      isLoading.value = true;
      try {
        const id = route.params.id;
        await axios.put(`products/${id}`, {
          title: formData.title,
          stock: formData.stock,
          location: formData.location,
          price: formData.price,
          sell_price: formData.sell_price
        });

        await router.push({
          path: "/products",
          query: { success: "Product updated successfully!" }
        });
      } catch (error) {
        console.error("Error updating product:", error);
        alert("Failed to update product. Please try again.");
      } finally {
        isLoading.value = false;
      }
    };

    return {
      formData,
      isLoading,
      submit
    };
  }
};
</script>
