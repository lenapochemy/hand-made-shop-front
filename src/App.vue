<script setup>
import {useCartStore} from "@/stores/cart.js";
import {useAuthStore} from "@/stores/auth";
import {onMounted} from "vue";
import {useRouter} from "vue-router";

const auth = useAuthStore();
const cart = useCartStore()
const router = useRouter()


onMounted(() => {
  auth.checkAuth();
});


</script>

<template>
    <div>
      <nav class="top-nav">
        <div class="nav-left">

          <router-link class="nav-link" to="/">Товары</router-link>
          <router-link class="nav-link" to="/constructor">Конструкторы</router-link>
          <router-link class="nav-link" to="/idea">Идеи</router-link>

        </div>

        <div class="nav-right">
          <router-link v-if="auth.user && auth.user.shopId" class="nav-link" :to="`/shop/${auth.user.shopId}`">
            Мой магазин
          </router-link>
          <router-link class="nav-link" to="/cart">Корзина ({{ cart.totalCount }})</router-link>

          <template v-if="auth.isAuth">
            <router-link class="nav-link" to="/notifications">Уведомления</router-link>
            <router-link class="nav-link profile-link" to="/profile">
              {{ auth.user.username }}
            </router-link>

          </template>

          <router-link v-else class="nav-link login-link" to="/login">
            Войти
          </router-link>

        </div>

      </nav>

      <main class="page-content">
        <router-view/>
      </main>

    </div>

</template>

<style scoped>

.top-nav {
  position: sticky;
  top: 0;
  z-index: 1000;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 10px 20px;

  background: white;

  border-bottom: 1px solid #d9d9d9;
}

.nav-left,
.nav-right {
  display: flex;
  align-items: center;
  gap: 18px;
}

.nav-link {
  color: #222;
  text-decoration: none;

  font-size: 15px;
  line-height: 1;

  padding-bottom: 2px;

  border-bottom: 1px solid transparent;

  transition:
      border-color 0.15s ease,
      color 0.15s ease;
}

.nav-link:hover {
  border-bottom: 1px solid #222;
}

.router-link-active {
  font-weight: 600;
  border-bottom: 2px solid #222;
}

.profile-link {
  margin-left: 8px;
}

.page-content {
  padding: 20px;
}

</style>