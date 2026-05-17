<script setup>
import {baseUrl} from "@/main.js";
import api from "@/api.js"
import {onMounted, ref} from "vue";
import ProductsListComponent from "@/components/product/ProductsListComponent.vue";

const url = baseUrl + "category/all"

let categories = ref([])
let products = ref([])
let errorGet = ref()
const getCategories = async () => {
  try {
    const response = await api.get(url);
    categories.value = response.data;
    console.log(categories.value)
    errorGet.value = undefined
  } catch (err) {
    categories.value = undefined
    errorGet.value = err.response.data
  }
}

const getProductsByCategory = async (category) => {
  try {
    const response = await api.get(baseUrl + "product/category/" + category);
    products.value = response.data;
    console.log(products.value)
    errorGet.value = undefined
  } catch (err) {
    products.value = undefined
    errorGet.value = err.response.data
  }
}
const getProducts = async () => {
  try {
    const response = await api.get(baseUrl + "product/all");
    products.value = response.data;
    console.log(products.value)
    errorGet.value = undefined
  } catch (err) {
    products.value = undefined
    errorGet.value = err.response.data
  }
}

onMounted(() => {
  getCategories()
  getProducts()
})
</script>

<template>

  <div class="page">
    <div class="categories">
      <button class="category-button" v-for="cat in categories" :key="cat.id" @click="getProductsByCategory(cat.name)">
        {{ cat.name }}
      </button>
    </div>

    <div v-if="products !== undefined">
      <ProductsListComponent :products="products"/>
    </div>
    <div class="error">{{ errorGet }}</div>
  </div>
</template>

<style scoped>

.page {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
}

.categories {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e5e5;
}

.category-button {
  border: 1px solid #cfcfcf;
  background: white;
  padding: 10px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: 0.15s;
}

.category-button:hover {
  background: #f5f5f5;
  border-color: #999;
}

.error {
  color: #b00020;
  font-size: 14px;
}
@media (max-width: 700px) {
  .page {
    padding: 16px;
  }
  .categories {
    gap: 8px;
  }
  .category-button {
    width: 100%;
    text-align: left;
  }
}
</style>