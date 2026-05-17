<script setup>
import {useRoute, useRouter} from "vue-router";
import {baseUrl} from "@/main.js";
import {onMounted, ref} from "vue";
import api from "@/api.js"
import {useCartStore} from "@/stores/cart.js";

const route = useRoute()
const cart = useCartStore()

const productId = route.params.productId
const url = baseUrl + "product/" + productId

let product = ref()
let errorGet = ref()

const getProduct = async () => {
  try {
    const response = await api.get(url);
    product.value = response.data;
    console.log(product.value)
    errorGet.value = undefined
  } catch (err) {
    product.value = undefined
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

onMounted(() => getProduct())

</script>

<template>

  <div v-if="product" class="product-page">
    <div class="product-layout">
      <div class="gallery">
        <img v-for="i in product.photos" :key="i"
             class="main-photo" :src="i" :alt="product.name"
        >
      </div>

      <div class="info">
        <h1 class="title">{{ product.name }}</h1>
        <div class="cost">{{ product.cost }} ₽</div>
        <div class="descr">{{ product.description }}</div>

        <div class="meta-block">
          <div class="meta-row">
            <span class="label">Категория:</span>
            <span class="value">{{ product.category.name }}</span>
          </div>

          <div class="meta-row">
            <span class="label">Магазин:</span>
            <a class="shop-link" @click.prevent="openShop(product.shopId)">
              {{ product.shopName }}
            </a>
          </div>

          <div class="meta-row">
            <div v-if="product.count === 0">
              <span class="value">Нет в наличии</span>
            </div>
            <div v-else>
              <span class="label">В наличии:</span>
              <span class="value">{{ product.count }} шт.</span>
            </div>
          </div>

          <div class="meta-row">
            <span class="label">Повтор:</span>
            <span class="value">
              {{
                product.repeatIsPossible
                    ? 'возможен'
                    : 'невозможен'
              }}
            </span>
          </div>

        </div>

        <div class="materials">
          <div class="materials-title">Материалы</div>
          <div class="materials-list">
            <div v-for="m in product.materialList" :key="m.id" class="material">
              {{ m.color }} {{ m.name }}
            </div>
          </div>
        </div>

        <button class="cart-button" @click="cart.addProductToCart(product)">
          Добавить в корзину
        </button>

      </div>

    </div>

    <div v-if="errorGet" class="error">{{ errorGet }}
    </div>

  </div>

</template>
<style scoped>

.product-page {
  max-width: 1400px;
}

.product-layout {
  display: grid;
  grid-template-columns: 1fr 420px;

  gap: 40px;

  align-items: start;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  gap: 16px;
}

.main-photo {
  width: 100%;
  aspect-ratio: 1 / 1;

  object-fit: cover;

  background: #f3f3f3;
}

.info {
  position: sticky;
  top: 90px;

  display: flex;
  flex-direction: column;

  gap: 20px;
}

.title {
  margin: 0;

  font-size: 34px;
  line-height: 1.1;

  font-weight: 600;

  color: #111;
}

.cost {
  font-size: 32px;
  font-weight: 600;

  color: #111;
}

.descr {
  line-height: 1.6;

  color: #333;
}

.meta-block {
  display: flex;
  flex-direction: column;

  gap: 12px;

  padding-top: 8px;

  border-top: 1px solid #ddd;
}

.meta-row {
  display: flex;
  gap: 8px;

  flex-wrap: wrap;
}

.label {
  color: #777;
}

.value {
  color: #111;
}

.shop-link {
  color: #111;

  cursor: pointer;

  text-decoration: none;
}

.shop-link:hover {
  text-decoration: underline;
}

.materials {
  display: flex;
  flex-direction: column;

  gap: 12px;
}

.materials-title {
  font-size: 18px;
  font-weight: 600;
}

.materials-list {
  display: flex;
  flex-wrap: wrap;

  gap: 10px;
}

.material {
  padding: 6px 10px;

  border: 1px solid #ddd;

  font-size: 14px;
}

.cart-button {
  margin-top: 8px;

  width: fit-content;

  padding: 12px 18px;

  border: 1px solid #111;

  background: white;

  font-size: 15px;

  cursor: pointer;

  transition: 0.15s ease;
}

.cart-button:hover {
  background: #111;
  color: white;
}

.error {
  margin-top: 20px;

  color: red;
}

@media (max-width: 1100px) {

  .product-layout {
    grid-template-columns: 1fr;
  }

  .info {
    position: static;
  }

}

@media (max-width: 700px) {

  .gallery {
    grid-template-columns: 1fr;
  }

  .title {
    font-size: 28px;
  }

  .cost {
    font-size: 26px;
  }

}

</style>