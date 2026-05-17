<script setup>
import api from "@/api.js";
import {baseUrl} from "@/main.js";
import {computed, onMounted, ref} from "vue";
import {useRoute, useRouter} from "vue-router";

const orders = ref([])
const errorGet = ref()
const selectedStatus = ref("ALL")

const router = useRouter()
const openShop = (shopId) => {
  router.push({
    name: "Shop",
    params: {
      shopId: shopId
    }
  });
};

const route = useRoute()
const isShopOrders = route.name === "OrdersByShop"

const getOrders = async () => {
  try {
    let url = baseUrl + "order"
    if (isShopOrders) url = url + "/shop"
    const response = await api.get(url);
    orders.value = response.data;
    console.log(orders.value)
    errorGet.value = undefined
  } catch (err) {
    orders.value = undefined
    errorGet.value = err.response.data
  }
}
const filteredOrders = computed(() => {
  if (selectedStatus.value === "ALL") {
    return orders.value
  }
  return orders.value.filter(order =>
      order.status === selectedStatus.value
  )
})

onMounted(() => {
  getOrders()
})

const calcProductsCount = (order) => {
  // console.log(order)
  return order.productList.length + order.chosenConstructorList.length
}

const wordForProductCount = (order) => {
  let count = calcProductsCount(order)
  if (count === 1) return 'товар'
  if (count < 5) return 'товара'
  return 'товаров'
}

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

const openOrder = (orderId) => {
  if(isShopOrders){
    router.push({
      name: "OrderForShop",
      params: {
        orderId: orderId
      }
    });
  } else {
    router.push({
      name: "Order",
      params: {
        orderId: orderId
      }
    });
  }
};

</script>

<template>

  <div>{{ errorGet }}</div>
  <div v-if="orders" class="filter-block">
    <div class="help">Это тестовая версия приложения, все заказы не настоящие</div>
    <label>Фильтровать</label>
    <select v-model="selectedStatus">
      <option value="ALL">Все</option>
      <option value="CREATED">Новые</option>
      <option value="APPROVED">Подтвержденные мастером</option>
      <option value="DONE">Завершенные</option>
      <option value="CANCELLED_BY_MASTER">Отмененые мастером</option>
      <option value="CANCELLED_BY_CLIENT">Отмененые клиентом</option>
    </select>
  </div>

  <div class="order" v-for="o in filteredOrders" :key="o.id">
    <div @click.prevent="openOrder(o.id)">Заказ № {{ o.id }}</div>
    <span>{{ calcProductsCount(o) }} {{ wordForProductCount(o) }} из магазина </span>
    <span @click.prevent="openShop(o.shopId)">{{ o.shopName }}</span>
    <div class="images">
      <div v-for="p in o.productList">
        <img @click.prevent="openProduct(p.product.id)" class="order-photo" :src="p.product.photos?.[0]"
             :alt="p.product.name">
      </div>
      <div v-for="c in o.chosenConstructorList">
        <img @click.prevent="openConstructor(c.constructor.id)" class="order-photo" :src="c.constructor.photo"
             :alt="c.constructor.name">
      </div>
    </div>
    <div v-if="isShopOrders">
      <div v-if="o.status === 'CREATED'">Создан</div>
      <div v-if="o.status === 'CANCELLED_BY_MASTER'">Вы отменили заказ</div>
      <div v-if="o.status === 'CANCELLED_BY_CLIENT'">Отменен заказчиком</div>
      <div v-if="o.status === 'APPROVED'">Вы подтвердили заказ</div>
      <div v-if="o.status === 'DONE'">Завершен</div>
    </div>
    <div v-else>
      <div v-if="o.status === 'CREATED'">Создан</div>
      <div v-if="o.status === 'CANCELLED_BY_MASTER'">Отменен мастером</div>
      <div v-if="o.status === 'CANCELLED_BY_CLIENT'">Вы отменили заказ</div>
      <div v-if="o.status === 'APPROVED'">Подтвержден мастером</div>
      <div v-if="o.status === 'DONE'">Завершен</div>
    </div>
  </div>

</template>

<style scoped>
.order {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 12px;

  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order:hover {
  border-color: #bbb;
}

.images {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.order-photo {
  width: 90px;
  height: 90px;
  object-fit: scale-down;

  border: 1px solid #eee;
  border-radius: 8px;
  padding: 4px;
  background: #fff;
}

.filter-block {
  display: flex;
  flex-direction: column;
  gap: 8px;

  margin-bottom: 16px;
  width: 220px;
}

select {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
}
</style>