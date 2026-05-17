<script setup>
import {onMounted, ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import api from "@/api";
import {useAuthStore} from "@/stores/auth.js";

const route = useRoute()

const notificationId =
    route.params.notificationId

const notification = ref(null)

const loading = ref(false)

const error = ref("")


const getNotification = async () => {

  loading.value = true
  try {
    const response =
        await api.get(
            "/notification/" + notificationId
        )
    notification.value = response.data
  } catch (e) {

    if (e.response?.data) {
      error.value = e.response.data
    } else {
      error.value = "Ошибка загрузки уведомления"
    }
  } finally {
    loading.value = false
  }
}


const readNotification = async () => {
  try {
    await api.post(
        "/notification/" +
        notificationId +
        "/read"
    )
  } catch (e) {
    console.log(e)
  }
}


const typeToText = (type) => {
  switch (type) {
    case "ORDER":
      return "Заказ"
    case "CANCEL":
      return "Отмена"
    case "ORDER_UPDATE":
      return "Обновление заказа"
    default:
      return type
  }
}
const router = useRouter()

const openOrder = () => {
  if(notification.value.type === 'ORDER_IN_SHOP'){
    router.push({
      name: "OrderForShop",
      params: {
        orderId: notification.value.orderId
      }
    });
  } else {
    router.push({
      name: "Order",
      params: {
        orderId: notification.value.orderId
      }
    });
  }
};


onMounted(async () => {

  await getNotification()
  await readNotification()

})
</script>

<template>

  <div class="container">

    <div v-if="loading">Загрузка...</div>

    <div v-if="notification" class="notification-card">

<!--      <h2>{{ typeToText(notification.type) }}</h2>-->

      <div class="status">
        <h2 v-if="notification.read">Прочитано</h2>
        <h2 v-else>Новое уведомление</h2>
      </div>

      <div class="message">{{ notification.message }}</div>
    <div v-if="notification.type === 'ORDER' || notification.type === 'ORDER_IN_SHOP'">
      <button @click.prevent="openOrder">Перейти к заказу</button>
    </div>
    </div>

    <div v-if="error" class="error">{{ error }}</div>

  </div>

</template>

<style scoped>

.container {
  display: flex;
  flex-direction: column;
  gap: 16px;

  max-width: 820px;

  margin: 40px auto;
}

.notification-card {
  display: flex;
  flex-direction: column;
  gap: 18px;

  padding: 24px;

  border: 1px solid #dcdcdc;
  background: white;
}

.status h2 {
  margin: 0;

  font-size: 26px;
  font-weight: 600;

  color: #222;
}

.message {
  font-size: 16px;
  line-height: 1.5;

  color: #444;

  white-space: pre-wrap;
  word-break: break-word;
}

button {
  width: fit-content;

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
  color: #b42318;
}

</style>