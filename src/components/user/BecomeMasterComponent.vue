<script setup>
import {computed, ref} from "vue";
import api from "@/api.js";
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from "vue-router";

const auth = useAuthStore();

const inn = ref("");
const error = ref("");
const success = ref("");

const needInn = computed(() => {
  return !auth.user?.inn;
});

const router = useRouter()
const openProfile = () => {
  router.push("/profile");
};


const becomeMaster = async () => {
  error.value = "";
  success.value = "";

  try {
    if (needInn.value && !inn.value) {
      error.value = "Введите ИНН";
      return;
    }

    const params = new URLSearchParams();

    if (needInn.value) {
      params.append("inn", inn.value);
    }

    const response = await api.post(
        "/user/master?" + params.toString()
    );

    await auth.checkAuth()

    success.value = "Теперь вы мастер!";
  } catch (e) {
    if (e.response?.data) {
      error.value = e.response.data;
    } else {
      error.value = "Ошибка";
    }
  }
};
</script>

<template>
  <div class="master-container">

    <h2>Стать мастером</h2>

    <div v-if="auth.user?.role === 'MASTER'">
      Вы уже мастер
    </div>

    <div v-else>

      <div v-if="!success">
        <div v-if="needInn">
          <div class="help">ИНН нужен, чтобы подтвердить ваш статус самозанятого или индивидуального предпринимателя
          </div>
          <br>
          <div class="help">Это тестовая версия приложения, вводить свои реальные данные не обязательно, они не будут
            проверяться
          </div>
          <br>
          <label>Введите ИНН</label> <br>
          <input v-model="inn" type="number" placeholder="ИНН">
        </div>

        <button @click="becomeMaster">
          Стать мастером
        </button>
      </div>
      <div v-if="success" class="success">
        <div>{{ success }}</div>
        <button @click.prevent="openProfile">Вернуться в профиль</button>
      </div>

      <div v-if="error" class="error">
        {{ error }}
      </div>

    </div>

  </div>
</template>

<style scoped>
.help {
  font-size: small;
}

.master-container {
  display: flex;
  flex-direction: column;
  gap: 14px;

  width: 360px;

  margin: 50px auto;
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

label {
  font-size: 14px;
  font-weight: 500;

  color: #444;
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

.success {
  color: #1f7a1f;
}

</style>