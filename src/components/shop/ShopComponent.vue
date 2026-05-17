<script setup>
import {useRoute, useRouter} from "vue-router";
import {baseUrl} from "@/main.js";
import {onMounted, ref} from "vue";
import api from "@/api.js"
import ProductsListComponent from "@/components/product/ProductsListComponent.vue";
import IdeaListComponent from "@/components/idea/IdeaListComponent.vue";
import ConstructorListComponent from "@/components/constructor/ConstructorListComponent.vue";
import {useAuthStore} from "@/stores/auth.js";

const route = useRoute()

const shopId = route.params.shopId
const url = baseUrl + "shop/" + shopId

let shop = ref()
let errorGet = ref()
const auth = useAuthStore()
const isMyShop = () => {
  console.log(auth.user)
  console.log(auth.user.shopId)
  console.log(shopId)
  if (auth.user) {
    return auth.user.shopId == shopId
  } else return false
}

const router = useRouter()

const openCreateProduct = () => {
  router.push("/product/create");
};

const openCreateIdea = () => {
  router.push("/idea/create");
};

const openCreateConstructor = () => {
  router.push("/constructor/create");
};

const openOrders = () => {
  router.push("/shop/order");
};


const getShop = async () => {
  try {
    const response = await api.get(url);
    shop.value = response.data;
    console.log(shop.value)
    errorGet.value = undefined
  } catch (err) {
    shop.value = undefined
    errorGet.value = err.response.data
  }
}

onMounted(() => {
  auth.checkAuth()
  getShop()
})


</script>

<template>
  <div v-if="shop">
    <div class="container">
      <div class="img-div">
        <img class="main-photo" :src="shop.logo" :alt="shop.name">
      </div>
      <div class="text-div">
        <a>Магазин</a>
        <a>{{ shop.name }}</a>
      </div>
    </div>
    <div v-if="isMyShop()">
      <button @click="openOrders">Заказы</button>
    </div>
    <a class="chapter">Товары ({{ shop.products.length }})</a>
    <button v-if="isMyShop()" @click.prevent="openCreateProduct">Добавить товар</button>
    <ProductsListComponent :products="shop.products"/>

    <a class="chapter">Конструкторы ({{ shop.constructorDtos.length }})</a>
    <button v-if="isMyShop()" @click.prevent="openCreateConstructor">Добавить констуктор</button>
    <ConstructorListComponent :constructors="shop.constructorDtos"/>

    <a class="chapter">Идеи ({{ shop.ideaList.length }})</a>
    <button v-if="isMyShop()" @click.prevent="openCreateIdea">Добавить идею</button>
    <IdeaListComponent :ideas="shop.ideaList"/>
    <div>{{ errorGet }}</div>
  </div>
</template>

<style scoped>

.container {
  display: flex;
  align-items: center;
  gap: 24px;

  margin-bottom: 32px;
  padding: 24px;

  border: 1px solid #dcdcdc;
  background: white;
}

.img-div {
  flex-shrink: 0;
}

.main-photo {
  width: 140px;
  height: 140px;

  object-fit: cover;

  border: 1px solid #dcdcdc;
}

.text-div {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.text-div a {
  font-size: 32px;
  font-weight: 600;

  color: #222;
}

.chapter {
  display: block;

  margin-top: 42px;
  margin-bottom: 18px;

  font-size: 24px;
  font-weight: 600;

  color: #222;
}

button {
  padding: 10px 18px;

  border: 1px solid #d0d0d0;
  background: white;

  font-size: 15px;

  cursor: pointer;

  transition: 0.15s;
}

button:hover {
  background: #f5f5f5;
}

.error {
  margin-top: 20px;
  color: #b42318;
}

</style>