<script setup>
import {ref} from "vue";
import api from "@/api";
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from "vue-router";

const name = ref("");
const file = ref(null);
const imagePreview = ref(null);
const shop = ref()

const error = ref("");
const success = ref("");

const auth = useAuthStore()

const onFileChange = (event) => {
  const selectedFile = event.target.files[0];
  file.value = selectedFile;
  if (selectedFile) {
    imagePreview.value =
        URL.createObjectURL(selectedFile);
  }
};

const createShop = async () => {
  error.value = "";
  success.value = "";

  try {

    if (!name.value.trim()) {
      error.value = "Введите название магазина";
      return;
    }

    if (!file.value) {
      error.value = "Выберите фото";
      return;
    }

    const formData = new FormData();

    const shopDTO = {
      name: name.value
    };

    formData.append(
        "shopCreateDTO",
        new Blob(
            [JSON.stringify(shopDTO)],
            {type: "application/json"}
        )
    );

    formData.append("file", file.value);

    const response = await api.post(
        "/shop",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
    );

    success.value = "Магазин успешно создан";
    shop.value = response.data;
    console.log(response.data);

    name.value = "";
    file.value = null;
    imagePreview.value = null;

  } catch (e) {

    if (e.response?.data) {
      error.value = e.response.data;
    } else {
      error.value = "Ошибка создания магазина";
    }

  }
};

const router = useRouter()
const openShop = (shopId) => {
  router.push({
    name: "Shop",
    params: {
      shopId: shopId
    }
  });
};
</script>

<template>
  <div v-if="auth.user.shopId">
    <span>У вас уже есть магазин </span>
    <span @click.prevent="openShop(auth.user.shopId)"> {{ auth.user.shopName }}</span>
  </div>
  <div class="shop-create-container">

    <h2>Создание магазина</h2>

    <div v-if="!shop">
      <input v-model="name" type="text" placeholder="Название магазина">

      <input type="file" accept="image/*" @change="onFileChange">

      <div v-if="imagePreview" class="preview-block">
        <img :src="imagePreview" alt="preview" class="preview-image">
      </div>
      <button @click="createShop">
        Создать магазин
      </button>
    </div>
    <div v-if="success" class="success">
      <div>{{ success }}</div>
      <button class="shop-link" @click.prevent="openShop(shop.id)">Перейти в магазин</button>
    </div>

    <div v-if="error" class="error">
      {{ error }}
    </div>

  </div>
</template>

<style scoped>

.shop-create-container {
  display: flex;
  flex-direction: column;
  gap: 14px;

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

input {
  padding: 10px 12px;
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

.preview-block {
  margin-top: 6px;
}

.preview-image {
  width: 180px;
  height: 180px;

  object-fit: cover;

  border: 1px solid #dcdcdc;
}

.shop-link {
  cursor: pointer;

  text-decoration: underline;
}

.shop-link:hover {
  color: black;
}

input[type="file"] {
  padding: 0;

  border: none;

  font-size: 14px;
}

input[type="file"]::file-selector-button {
  margin-right: 12px;
  padding: 10px 18px;

  border: 1px solid #d0d0d0;
  background: white;

  font-size: 15px;

  cursor: pointer;

  transition: 0.15s;
}

input[type="file"]::file-selector-button:hover {
  background: #f5f5f5;
}

</style>