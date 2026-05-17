<script setup>
import {ref} from "vue";
import {useRouter} from "vue-router";
import api from "@/api.js";

const router = useRouter()

const username = ref("")
const password = ref("")

const surname = ref("")
const name = ref("")
const middleName = ref("")

const phoneNumber = ref("")
const emailAddress = ref("")

const avatarFile = ref(null)
const avatarPreview = ref(null)

const loading = ref(false)

const success = ref("")
const error = ref("")



const validate = () => {
  if (!username.value.trim()) {
    error.value = "Введите логин"
    return false
  }

  if (!password.value.trim()) {
    error.value = "Введите пароль"
    return false
  }

  if (!surname.value.trim()) {
    error.value = "Введите фамилию"
    return false
  }

  if (!name.value.trim()) {
    error.value = "Введите имя"
    return false
  }


  if (!phoneNumber.value.trim()) {
    error.value = "Введите телефон"
    return false
  }

  if (!emailAddress.value.trim()) {
    error.value = "Введите email"
    return false
  }
  return true
}

const onAvatarChange = (event) => {
  const file = event.target.files[0]
  if (!file) {
    return
  }
  avatarFile.value = file
  avatarPreview.value =
      URL.createObjectURL(file)
}


const register = async () => {

  error.value = ""
  success.value = ""
  if (!validate()) {
    return
  }
  loading.value = true
  try {

    const dto = {
      username: username.value,
      password: password.value,
      surname: surname.value,
      name: name.value,
      middleName: middleName.value,
      phoneNumber: phoneNumber.value,
      emailAddress: emailAddress.value
    }
    const formData = new FormData()
    formData.append(
        "userCreateDTO",
        new Blob(
            [JSON.stringify(dto)],
            {
              type: "application/json"
            }
        )
    )
    if (avatarFile.value) {
      formData.append(
          "file",
          avatarFile.value
      )
    }
    await api.post(
        "/user/reg",
        formData,
        {
          headers: {
            "Content-Type":
                "multipart/form-data"
          }
        }
    )
    success.value = "Регистрация успешна"

    setTimeout(() => {

      router.push("/login")

    }, 1000)

  } catch (e) {
    if (e.response?.data) {
      error.value = e.response.data
    } else {
      error.value =
          "Ошибка регистрации"
    }

  } finally {
    loading.value = false
  }

}
</script>

<template>

  <div class="container">

    <h2>Регистрация</h2>

    <div class="help">Это тестовая версия приложения, вводить свои реальные данные не обязательно</div>

    <label>Имя пользователя</label>
    <input v-model="username" placeholder="Введите логин">

    <label>Пароль</label>
    <input v-model="password" type="password" placeholder="Введите пароль">

    <label>Фамилия</label>
    <input v-model="surname" placeholder="Введите фамилию">

    <label>Имя</label>
    <input v-model="name" placeholder="Введите имя">

    <label>Отчество</label>
    <input v-model="middleName" placeholder="Введите отчество">

    <label>Телефон</label>
    <input v-model="phoneNumber" placeholder="+79991234567">

    <label>Email</label>
    <input v-model="emailAddress" placeholder="example@mail.com">

    <label>Аватар</label>
    <input type="file" accept="image/*" @change="onAvatarChange">

    <div v-if="avatarPreview" class="avatar-preview-block">
      <img :src="avatarPreview" alt="avatar" class="avatar-preview">
    </div>

    <button :disabled="loading" @click="register">Зарегистрироваться</button>

    <div v-if="success" class="success">{{ success }}</div>

    <div v-if="error" class="error">{{ error }}</div>

    <div class="login-link">
      Уже есть аккаунт?
      <span class="link" @click="router.push('/login')">Войти</span>
    </div>

  </div>

</template>

<style scoped>

.container {
  display: flex;
  flex-direction: column;
  gap: 12px;

  width: 420px;

  margin: 40px auto;
  padding: 30px;

  border: 1px solid #dcdcdc;
  background: white;
}

h2 {
  margin: 0 0 10px;

  font-size: 30px;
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
  margin-top: 8px;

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

button:disabled {
  opacity: 0.7;
  cursor: default;
}

.success {
  color: #1f7a1f;
}

.error {
  color: #b42318;
}

.login-link {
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

.avatar-preview-block {
  margin-top: 8px;
}

.avatar-preview {
  width: 140px;
  height: 140px;

  object-fit: cover;

  border: 1px solid #dcdcdc;
}

</style>