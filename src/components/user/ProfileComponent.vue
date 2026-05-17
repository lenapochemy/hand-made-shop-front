<script setup>
import api from "@/api.js";
import {baseUrl} from "@/main.js";
import {onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {useAuthStore} from "@/stores/auth.js";

const user = ref()
const errorGet = ref()

const getMe = async () => {
  try {
    const response = await api.get(baseUrl + "user/me");
    user.value = response.data;
    console.log(user.value)
    errorGet.value = undefined
  } catch (err) {
    user.value = undefined
    errorGet.value = err.response.data
  }
}

const getInitials = (user) => {
  return `${user.value.surname?.[0] || ''}${user.value.name?.[0] || ''}`
}

const router = useRouter()
const auth = useAuthStore();

const openShop = (shopId) => {
  router.push({
    name: "Shop",
    params: {
      shopId: shopId
    }
  });
};

const openOrders = () => {
  router.push("/order");
};

const becomeMaster = () => {
  router.push("/master");
};

const openCreateShop = () => {
  router.push("/shop/create");
};

const logout = () =>{
  auth.logout();
  router.push("/");
}

onMounted(() => getMe())

</script>

<template>

  <div>{{errorGet}}</div>
  <button @click="logout">Выйти</button>

  <div v-if="user" class="user-card">

    <div class="user-info">
      <h2 class="user-name">
        {{ user.surname }} {{ user.name }} {{ user.middleName || '' }}
      </h2>
      <img
          v-if="user.avatar"
          :src="user.avatar"
          alt="Аватар"
          class="avatar"
      >

      <div class="info-row">
        <span class="label">Логин: </span>
        <span class="value">{{ user.username }}</span>
      </div>

      <div class="info-row">
        <span class="label">Email: </span>
        <span class="value">{{ user.emailAddress }}</span>
      </div>

      <div class="info-row">
        <span class="label">Телефон: </span>
        <span class="value">{{ user.phoneNumber }}</span>
      </div>

      <div v-if="user.role === 'CUSTOMER'" class="info-row">
        <span class="value">Покупатель</span>
       <button @click.prevent="becomeMaster">Стать мастером</button>
      </div>
      <div v-if="user.role === 'MASTER'" class="info-row">
        <span class="value">Мастер</span>
        <div v-if="user.status === 'INDIVIDUAL_ENTREPRENEUR'" class="user-status" :class="user.status.toLowerCase()">
          Индивидуальный предприниматель
        </div>
        <div v-if="user.status === 'SELF_EMPLOYED'" class="user-status" :class="user.status.toLowerCase()">
          Самозанятый
        </div>
      </div>

      <div v-if="user.inn" class="info-row">
        <span class="label">ИНН: </span>
        <span class="value">{{ user.inn }}</span>
      </div>


      <div v-if="user.shopName" @click.prevent="openShop(user.shopId)" class="info-row shop-row">
        <span class="label">Магазин: </span>
        <span class="value">{{ user.shopName }}</span>
      </div>

      <div v-if="!user.shopName" class="info-row">
        <span>У вас нет магазина </span>
        <button @click.prevent="openCreateShop" v-if="user.role === 'MASTER'">Создать</button>
        <span v-if="user.role === 'CUSTOMER'">Чтобы создать магазин, надо стать мастером</span>
      </div>
    </div>

    <button @click.prevent="openOrders">Мои заказы</button>
  </div>

</template>

<style scoped>

.user-card {
  max-width: 820px;

  margin: 40px auto;
  padding: 32px;

  border: 1px solid #dcdcdc;
  background: white;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.user-name {
  margin: 0;

  font-size: 32px;
  font-weight: 600;

  color: #222;
}

.avatar {
  width: 160px;
  height: 160px;

  object-fit: cover;

  border: 1px solid #dcdcdc;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 10px;

  flex-wrap: wrap;

  font-size: 16px;
}

.label {
  font-weight: 600;
  color: #444;
}

.value {
  color: #222;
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

.user-status {
  padding: 6px 12px;

  border: 1px solid #dcdcdc;
  background: #fafafa;

  font-size: 14px;
}

.info-row.shop-row {
  cursor: pointer;
}

.info-row.shop-row:hover .value {
  text-decoration: underline;
}

.error {
  margin-bottom: 16px;
  color: #b42318;
}

</style>