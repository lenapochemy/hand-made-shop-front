<script setup>
import {ref} from "vue";
import {useRouter} from "vue-router";
import {useAuthStore} from "@/stores/auth.js";

const username = ref("");
const password = ref("");
const error = ref("");

const auth = useAuthStore();
const router = useRouter();

const signIn = async () => {
  const ok = await auth.login(
      username.value,
      password.value
  );

  if (ok) {
    router.push("/");
  } else {
    error.value = "Неверный логин или пароль";
  }
};
</script>

<template>

  <div class="container">

    <h2>Вход</h2>
    <input v-model="username" placeholder="Логин">

    <input v-model="password" type="password" placeholder="Пароль">

    <button @click="signIn">Войти</button>

    <div class="error">{{ error }}</div>

    <div class="register-link">
      Нет аккаунта?
      <span class="link" @click="router.push('/register')">
        Зарегистрироваться
      </span>
    </div>

  </div>

</template>
<style scoped>

.container {
  display: flex;
  flex-direction: column;
  gap: 14px;

  width: 360px;

  margin: 60px auto;
  padding: 28px;

  border: 1px solid #dcdcdc;
  background: white;
}

h2 {
  margin: 0 0 10px;

  font-size: 28px;
  font-weight: 600;

  color: #222;
}

input {
  padding: 10px 12px;

  border: 1px solid #d0d0d0;

  font-size: 15px;
}

input:focus {
  outline: none;
  border-color: #999;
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
  color: #b42318;
}

.register-link {
  margin-top: 10px;

  font-size: 14px;
  color: #444;
}

.link {
  cursor: pointer;

  text-decoration: underline;
}

.link:hover {
  color: black;
}

</style>