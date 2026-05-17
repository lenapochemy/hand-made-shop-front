<script setup>
import {useCartStore} from '@/stores/cart.js'
import {onMounted, ref} from "vue";
import {baseUrl} from "@/main.js";
import api from "@/api.js"
import {useAuthStore} from "@/stores/auth.js";
import {useRoute, useRouter} from "vue-router";

const cart = useCartStore()
const auth = useAuthStore();

const route = useRoute()

const orderId = route.params.orderId
const isShopOrder = route.name === "OrderForShop"

const order = ref()
const reason = ref()
const reasonError = ref()
const errorGet = ref()
const errorCancel = ref()
const errorApprove = ref()
const message = ref()

const openShop = (shopId) => {
  router.push({
    name: "Shop",
    params: {
      shopId: shopId
    }
  });
};

const checkReason = () => {
  if (!reason.value || reason.value === "") {
    reasonError.value = "Введите причину"
  } else {
    reasonError.value = undefined
  }
}

const getOrder = async () => {
  try {
    const response = await api.get(baseUrl + "order/" + orderId);
    order.value = response.data;
    console.log(order.value)
    errorGet.value = undefined
  } catch (err) {
    order.value = undefined
    errorGet.value = err.response.data
  }
}

const cancelOrder = async () => {
  try {
    let url;
    if (isShopOrder) {
      url = baseUrl + "order/shop/" + orderId + "/cancel"
    } else {
      url = baseUrl + "order/" + orderId + "/cancel"
    }
    if (isShopOrder && !reason.value) {
      errorCancel.value = "Введите причину"
      return
    }
    let response;
    if (isShopOrder) {
      response = await api.post(url, reason.value);
    } else response = await api.post(url);
    order.value = response.data;
    console.log(order.value)
    errorCancel.value = undefined
  } catch (err) {
    errorCancel.value = err.response.data
  }
}
const approveOrder = async () => {
  try {
    const response = await api.post(baseUrl + "order/shop/" + orderId + "/approve");
    order.value = response.data;
    console.log(order.value)
    errorApprove.value = undefined
  } catch (err) {
    errorApprove.value = err.response.data
  }
}

const router = useRouter()
const openProduct = (productId) => {
  router.push({
    name: "Product",
    params: {
      productId: productId
    }
  });
};
const openConstructor = (constructorId) => {
  router.push({
    name: "Constructor",
    params: {
      constructorId: constructorId
    }
  });
};

const calcProductsCount = () => {
  return order.value.productList.length + order.value.chosenConstructorList.length
}

const wordForProductCount = () => {
  let count = calcProductsCount()
  if (count === 1) return 'товар'
  if (count < 5) return 'товара'
  return 'товаров'
}

onMounted(() => getOrder())

</script>

<template>
  <div v-if="order">
    <span>Заказ № {{ order.id }} в магазине </span>
    <span @click.prevent="openShop(order.shopId)">{{ order.shopName }}</span>
    <div>{{ calcProductsCount() }} {{ wordForProductCount() }}</div>
    <div class="container" v-for="item in order.productList">
      <div class="images">
        <img class="order-photo" :src="item.product.photos?.[0]"
             :alt="item.product.name">
      </div>
      <div class="text-div">
        <h3 @click.prevent="openProduct(item.product.id)">{{ item.product.name }}</h3>
        <div>{{ item.product.cost }} ₽</div>

      </div>
    </div>

    <div class="container" v-for="item in order.chosenConstructorList" :key="item.id">
      <div class="images">
        <img class="order-photo" :src="item.constructor.photo" :alt="item.constructor.name">
      </div>
      <div>
        <h3 @click.prevent="openConstructor(item.constructor.id)">{{ item.constructor.name }}</h3>

        <div v-for="e in item.elements">
          <a>{{ e.elementDTO.name }} - {{ e.variantDTO.name }}</a>
        </div>
        <div>{{ item.constructor.cost }} ₽</div>
      </div>
    </div>
    <div v-if="isShopOrder">
      <div v-if="order.status === 'CREATED'">Создан</div>
      <div v-if="order.status === 'CANCELLED_BY_MASTER'">Вы отменили заказ</div>
      <div v-if="order.status === 'CANCELLED_BY_CLIENT'">Отменен заказчиком</div>
      <div v-if="order.status === 'APPROVED'">Вы подтвердили заказ</div>
      <div v-if="order.status === 'DONE'">Завершен</div>
    </div>
    <div v-else>
    <div v-if="order.status === 'CREATED'">Заказ создан</div>
    <div v-if="order.status === 'CANCELLED_BY_MASTER'">Заказ отменен мастером</div>
    <div v-if="order.status === 'CANCELLED_BY_CLIENT'">Вы отменили заказ</div>
    <div v-if="order.status === 'APPROVED'">Заказ подтвержден мастером</div>
    <div v-if="order.status === 'DONE'">Заказ завершен</div>
  </div>
    <div v-if="order.status === 'CREATED'">
      <div v-if="isShopOrder">
        <label>Причина отмены</label>
        <input v-model="reason" type="text" placeholder="Введите причину отмены заказа" @change="checkReason">
        <div>{{reasonError}}</div>
      </div>
      <button @click.prevent="cancelOrder">Отменить заказ</button>
      <div class="error">{{ errorCancel }}</div>
    </div>
    <div v-if="order.status === 'CREATED' && isShopOrder">
      <button @click.prevent="approveOrder">Подтвердить заказ</button>
      <div class="error">{{ errorApprove }}</div>
    </div>

    <div>{{ errorGet }}</div>
    <div>{{ message }}</div>

  </div>
</template>

<style scoped>
.order-photo {
  width: 150px;
  height: 150px;
  object-fit: scale-down;

  border: 1px solid #eee;
  border-radius: 8px;
  padding: 4px;
  background: #fff;
}

.container {
  display: flex;
  gap: 12px;

  padding: 10px;
  border-bottom: 1px solid #eee;
}

.images {
  flex-shrink: 0;
}

.text-div {
  flex: 1;
}

h3 {
  margin: 0;
  cursor: pointer;
}

h3:hover {
  text-decoration: underline;
}

input {
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-top: 6px;
}

button {
  padding: 6px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  margin-top: 6px;
}

button:hover {
  border-color: #999;
}
</style>