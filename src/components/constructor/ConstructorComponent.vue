<script setup>
import {useRoute, useRouter} from "vue-router";
import {baseUrl} from "@/main.js";
import {onMounted, ref} from "vue";
import api from "@/api.js"
import {useCartStore} from "@/stores/cart.js";

const route = useRoute()
const cart = useCartStore()

const constructorId = route.params.constructorId
const url = baseUrl + "constructor/" + constructorId

let constructor = ref()
let errorGet = ref()
let errorAdd = ref()

let chosenConstructor = ref({
  constructor: undefined,
  elements: []
})


const getConstructor = async () => {
  try {
    const response = await api.get(url);
    constructor.value = response.data;
    console.log(constructor.value)
    errorGet.value = undefined
  } catch (err) {
    constructor.value = undefined
    errorGet.value = err.response.data
  }
}
const router = useRouter()
const openShop = (shopId) => {
  router.push({
    name: "Shop",
    params: {
      shopId: shopId
    }
  });
};

const isChosen = (elementId, variantId) => {
  const existing = chosenConstructor.value.elements.find(i => i.elementId === elementId)
  if (existing) {
    return existing.chosenVariantId === variantId
  } else return false
}

const chooseVariant = (elementId, elementName, variantId, variantName) => {
  const existing = chosenConstructor.value.elements.find(i => i.elementId === elementId)

  if (existing) {
    existing.chosenVariantId = variantId
  } else {
    chosenConstructor.value.elements.push({
      elementId: elementId,
      elementName: elementName,
      chosenVariantId: variantId,
      variantName: variantName
    })
  }
  console.log(chosenConstructor.value)
}

const addToCart = () => {
  if (chosenConstructor.value.elements.length !== constructor.value.elements.length) {
    errorAdd.value = "Не все элементы выбраны"
  } else {
    errorAdd.value = undefined;
    chosenConstructor.value.constructor = constructor.value
    cart.addConstrToCart(chosenConstructor.value)
  }
}

onMounted(() => getConstructor())

</script>

<template>

  <div class="constructor-page" v-if="constructor">
    <div class="main-card">
      <img class="main-photo" :src="constructor.photo" :alt="constructor.name">
      <div class="main-info">

        <div class="title">{{ constructor.name }}</div>
        <div class="descr">{{ constructor.description }}</div>
        <div class="info-line">Категория: {{ constructor.categoryName }}</div>

        <div class="shop-link" @click.prevent="openShop(constructor.shopId)">
          Магазин: {{ constructor.shopName }}
        </div>

        <div class="cost">{{ constructor.cost }} ₽</div>

        <button class="cart-button"
            :disabled="chosenConstructor.elements.length !== constructor.elements.length"
            @click="addToCart"
        >
          Добавить в корзину
        </button>

        <div class="error">{{ errorAdd }}</div>
      </div>
    </div>

    <div class="section-title">Элементы конструктора</div>
    <div class="element-card" v-for="e in constructor.elements" :key="e.id">

      <div class="element-header">
        <img class="element-photo" :src="e.photo" :alt="e.name">
        <div class="element-info">
          <div class="element-name">{{ e.name }}</div>
          <div class="element-descr">{{ e.description }}</div>
        </div>
      </div>

      <div class="variants-title">Варианты</div>

      <div class="variants-grid">
        <div class="variant-card" v-for="v in e.variants" :key="v.id">

          <img class="variant-photo" :src="v.photo" :alt="v.name">
          <div class="variant-name">{{ v.name }}</div>

          <div class="material">{{ v.material.color }} {{ v.material.name }}</div>

          <button v-if="!isChosen(e.id, v.id)" class="choose-button"
              @click.prevent="chooseVariant(e.id, e.name, v.id, v.name)"
          >
            Выбрать
          </button>

          <div v-else class="chosen">Выбрано</div>
        </div>
      </div>
    </div>
  </div>

  <div class="error">{{ errorGet }}</div>

</template>
<style scoped>

.constructor-page {
  max-width: 1300px;
  margin: 0 auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.main-card {
  display: flex;
  gap: 28px;
  border: 1px solid #dddddd;
  background: white;
  padding: 24px;
}

.main-photo {
  width: 320px;
  height: 320px;
  object-fit: cover;
  background: #f5f5f5;
  flex-shrink: 0;
}

.main-info {
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}

.title {
  font-size: 30px;
  font-weight: 600;
}

.descr {
  line-height: 1.5;
  color: #444;
}

.info-line {
  color: #666;
}

.shop-link {
  cursor: pointer;
  width: fit-content;
}

.shop-link:hover {
  text-decoration: underline;
}

.cost {
  font-size: 26px;
  font-weight: 600;
  margin-top: auto;
}

.cart-button {
  width: fit-content;
  padding: 10px 16px;
  border: none;
  background: #222;
  color: white;
  cursor: pointer;
}

.cart-button:hover {
  background: black;
}

.cart-button:disabled {
  opacity: 0.5;
  cursor: default;
}

.section-title {
  font-size: 24px;
  font-weight: 600;
}

.element-card {
  border: 1px solid #dddddd;
  background: white;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.element-header {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.element-photo {
  width: 120px;
  height: 120px;
  object-fit: cover;
  background: #f5f5f5;
  flex-shrink: 0;
}

.element-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.element-name {
  font-size: 18px;
  font-weight: 600;
}

.element-descr {
  color: #444;
  line-height: 1.4;
  font-size: 14px;
}

.variants-title {
  font-size: 16px;
  font-weight: 600;
}

.variants-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.variant-card {
  border: 1px solid #e3e3e3;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.variant-photo {
  width: 100%;
  aspect-ratio: 1/1;
  object-fit: cover;
  background: #f5f5f5;
}

.variant-name {
  font-size: 15px;
  font-weight: 500;
}

.material {
  color: #666;
  font-size: 13px;
}

.choose-button {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #cfcfcf;
  background: white;
  cursor: pointer;
  font-size: 13px;
}

.choose-button:hover {
  background: #f5f5f5;
}

.chosen {
  color: #0a7a32;
  font-weight: 500;
  font-size: 13px;
  text-align: center;
}

.error {
  color: #b00020;
}

@media (max-width: 1200px) {

  .variants-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

}

@media (max-width: 900px) {

  .main-card,
  .element-header {
    flex-direction: column;
  }

  .main-photo {
    width: 100%;
    height: 320px;
  }

  .variants-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

}

@media (max-width: 600px) {

  .variants-grid {
    grid-template-columns: 1fr;
  }

}

</style>