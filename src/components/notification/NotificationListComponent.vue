<script setup>
import {computed, onMounted, ref} from "vue";
import api from "@/api";
import {useRouter} from "vue-router";

const notifications = ref([])

const error = ref("")
const loading = ref(false)

const router = useRouter()


const loadNotifications = async () => {

  loading.value = true

  try {

    const response =
        await api.get("/notification/all")

    notifications.value = response.data

  } catch (e) {

    if (e.response?.data) {
      error.value = e.response.data
    } else {
      error.value = "Ошибка загрузки уведомлений"
    }

  } finally {

    loading.value = false

  }

}


const sortedNotifications = computed(() => {

  return [...notifications.value].sort((a, b) => {

    if (a.read === b.read) {
      return 0
    }

    return a.read ? 1 : -1

  })

})


const openNotification = (id) => {
  router.push({
    name: "Notification",
    params: {
      notificationId: id
    }
  })
}


const typeToText = (type) => {

  switch (type) {

    case "ORDER":
      return "Заказ"

    case "CANCEL":
      return "Отмена"

    case "ORDER_IN_SHOP":
      return "Заказ в вашем магазине"

    default:
      return type

  }

}


onMounted(() => {

  loadNotifications()

})
</script>

<template>

  <div class="container">

    <h2>Уведомления</h2>

    <div v-if="loading">Загрузка...</div>

    <!--    <div v-if="!loading && sortedNotifications.length === 0">Уведомлений нет</div>-->

    <div
        v-for="notification in sortedNotifications"
        :key="notification.id"
        class="notification-card"
        :class="{ unread: !notification.read }"
        @click="openNotification(notification.id)"
    >

      <div class="top-row">
        <div class="type">{{ typeToText(notification.type) }}</div>

        <div v-if="!notification.read" class="new-badge">Новое</div>
      </div>

      <div class="message">{{ notification.message }}</div>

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

h2 {
  margin: 0 0 10px;

  font-size: 30px;
  font-weight: 600;

  color: #222;
}

.notification-card {
  display: flex;
  flex-direction: column;
  gap: 12px;

  padding: 18px 20px;

  border: 1px solid #dcdcdc;
  background: white;

  cursor: pointer;

  transition: 0.15s;
}

.notification-card:hover {
  background: #fafafa;
}

.unread {
  border: 1px solid #222;
}

.top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.new-badge {
  padding: 4px 10px;

  border: 1px solid #d0d0d0;

  font-size: 12px;
  font-weight: 600;

  background: #f5f5f5;
}

.type {
  font-size: 15px;
  font-weight: 600;

  color: #222;
}

.message {
  color: #444;

  word-break: break-word;
}

.error {
  color: #b42318;
}

</style>