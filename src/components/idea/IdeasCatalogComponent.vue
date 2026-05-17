<script setup>
import {baseUrl} from "@/main.js";
import {onMounted, ref} from "vue";
import api from "@/api.js"
import IdeaListComponent from "@/components/idea/IdeaListComponent.vue";
import ProductsListComponent from "@/components/product/ProductsListComponent.vue";

const url = baseUrl + "idea"

let ideas = ref([])
let categories = ref([])
let errorGet = ref()
const getIdeas = async () => {
  try {
    const response = await api.get(url + "/all");
    ideas.value = response.data;
    console.log(ideas.value)
    errorGet.value = undefined
  } catch (err) {
    ideas.value = undefined
    errorGet.value = err.response.data
  }
}

const getCategories = async () => {
  try {
    const response = await api.get(baseUrl + "category/all");
    categories.value = response.data;
    console.log(categories.value)
    errorGet.value = undefined
  } catch (err) {
    categories.value = undefined
    errorGet.value = err.response.data
  }
}

const getIdeasByCategory = async (category) => {
  try {
    const response = await api.get(url + "/category/" + category);
    ideas.value = response.data;
    console.log(ideas.value)
    errorGet.value = undefined
  } catch (err) {
    ideas.value = undefined
    errorGet.value = err.response.data
  }
}

onMounted(() => {
  getCategories()
  getIdeas()
})

</script>
<template>

  <div class="page">
    <div class="categories">
      <button class="category-button" v-for="cat in categories" :key="cat.id" @click="getIdeasByCategory(cat.name)">
        {{ cat.name }}
      </button>
    </div>

    <div v-if="ideas !== undefined">
      <IdeaListComponent :ideas="ideas"/>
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