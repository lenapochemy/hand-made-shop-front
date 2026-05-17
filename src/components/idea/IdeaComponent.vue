<script setup>
import {useRoute, useRouter} from "vue-router";
import {baseUrl} from "@/main.js";
import {onMounted, ref} from "vue";
import api from "@/api.js"

const route = useRoute()

const ideaId = route.params.ideaId
const url = baseUrl + "idea/"

let idea = ref()
let errorGet = ref()

const getIdea = async () => {
  try {
    const response = await api.get(url + ideaId);
    idea.value = response.data;
    console.log(idea.value)
    errorGet.value = undefined
  } catch (err) {
    idea.value = undefined
    errorGet.value = err.response.data
  }
}

const likeIdea = async (ideaId) => {
  try {
    const response = await api.post(url + ideaId + "/like");
    idea.value = response.data;
    console.log(idea.value)
    errorGet.value = undefined
  } catch (err) {
    idea.value = undefined
    errorGet.value = err.response.data
  }
}

const router = useRouter()
const openShop = (shopId) => {
  router.push({
    name: "Shop",
    params: {
      shopId: shopId
    }
  });
};

onMounted(() => getIdea())

</script>

<template>
  <div v-if="idea" class="idea-page">
    <div class="idea-card">
      <div class="gallery">
        <img v-for="i in idea.photosURL" :key="i" class="main-photo" :src="i" :alt="idea.name">
      </div>
      <div class="content">
        <div class="top-line">
          <div>
            <div class="title">{{ idea.name }}</div>
            <div class="category">Категория: {{ idea.categoryName }}</div>
          </div>

          <div class="likes-block">
            <div class="likes-count">{{ idea.likesCount }} лайков</div>

            <button class="like-button" @click.prevent="likeIdea(idea.id)">
              Поддержать идею
            </button>
          </div>
        </div>

        <div class="description">{{ idea.description }}</div>

        <div class="shop-block">
          Автор:
          <span class="shop-link" @click.prevent="openShop(idea.shopId)">{{ idea.shopName }}</span>
        </div>
      </div>
    </div>
  </div>
  <div v-if="errorGet" class="error">{{ errorGet }}</div>
</template>

<style scoped>

.idea-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

.idea-card {
  background: white;
  border: 1px solid #d9d9d9;
  display: flex;
  flex-direction: column;
}

.gallery {
  display: flex;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid #ececec;
  overflow-x: auto;
}

.main-photo {
  width: 260px;
  height: 260px;
  object-fit: cover;
  flex-shrink: 0;
  background: #f5f5f5;
}

.content {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.top-line {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: flex-start;
}

.title {
  font-size: 30px;
  font-weight: 600;
  color: #222;
  margin-bottom: 8px;
}

.category {
  color: #777;
  font-size: 14px;
}

.description {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  white-space: pre-line;
}

.shop-block {
  font-size: 15px;
  color: #555;
}

.shop-link {
  cursor: pointer;
  color: #222;
  font-weight: 500;
  border-bottom: 1px solid transparent;
  transition: 0.15s;
}

.shop-link:hover {
  border-color: #222;
}

.likes-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
}

.likes-count {
  font-size: 15px;
  color: #555;
}

.like-button {
  background: #222;
  color: white;
  border: none;
  padding: 10px 18px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.15s;
}

.like-button:hover {
  background: #000;
}

.error {
  color: #b00020;
  padding: 24px;
}

@media (max-width: 800px) {

  .idea-page {
    padding: 12px;
  }

  .top-line {
    flex-direction: column;
  }

  .likes-block {
    align-items: flex-start;
  }

  .main-photo {
    width: 220px;
    height: 220px;
  }

}
</style>