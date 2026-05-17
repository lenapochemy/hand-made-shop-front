<script setup>
import {useRouter} from "vue-router";
import {computed, ref} from "vue";

const props = defineProps({
  ideas: [Object]
})

const router = useRouter()
const openShop = (shopId) => {
  router.push({
    name: "Shop",
    params: {
      shopId: shopId
    }
  });
};

const openIdea = (ideaId) => {
  router.push({
    name: "Idea",
    params: {
      ideaId: ideaId
    }
  });
};

const visibleCount = ref(6)

const visibleIdeas = computed(() => {
  return props.ideas.slice(0, visibleCount.value)
})

const showMore = () => {
  visibleCount.value += 6
}
</script>

<template>

  <div>
    <div class="ideas-grid">
      <div class="idea-card" v-for="i in visibleIdeas" :key="i.id">
        <div class="img-div">
          <img class="main-photo" :src="i.photosURL?.[0]" :alt="i.name">
        </div>

        <div class="text-div">
          <a class="name" @click.prevent="openIdea(i.id)">{{ i.name }}</a>
          <div class="descr">{{ i.description }}</div>
          <div class="bottom-info">
            <div class="meta">
              <div class="category">{{ i.categoryName }}</div>
              <a class="shop" @click.prevent="openShop(i.shopId)">{{ i.shopName }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="more-wrapper">
      <button v-if="visibleCount < ideas.length" class="more-button" @click="showMore">
        Показать ещё
      </button>

    </div>
  </div>
</template>

<style scoped>

.ideas-grid {
  display: grid;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 20px;
}

.idea-card {
  display: flex;
  gap: 18px;

  padding: 16px;

  border: 1px solid #dcdcdc;

  background: white;

  min-height: 220px;
}

.img-div {
  flex-shrink: 0;
}

.main-photo {
  width: 220px;
  height: 220px;

  object-fit: cover;

  background: #f3f3f3;
}

.text-div {
  flex: 1;

  display: flex;
  flex-direction: column;

  min-width: 0;
}

.name {
  width: fit-content;

  font-size: 22px;
  line-height: 1.2;

  color: #111;

  text-decoration: none;

  cursor: pointer;

  margin-bottom: 10px;
}

.name:hover {
  text-decoration: underline;
}

.descr {
  color: #444;

  line-height: 1.5;

  font-size: 14px;

  overflow: hidden;

  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
}

.bottom-info {
  margin-top: auto;

  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.meta {
  display: flex;
  flex-direction: column;

  gap: 6px;
}

.category {
  font-size: 13px;

  color: #777;
}

.shop {
  width: fit-content;

  font-size: 17px;

  color: #222;

  cursor: pointer;

  text-decoration: none;
}

.shop:hover {
  text-decoration: underline;
}

.more-wrapper {
  display: flex;
  justify-content: center;

  margin-top: 28px;
}

.more-button {
  background: white;

  border: 1px solid #222;

  padding: 10px 18px;

  font-size: 14px;

  cursor: pointer;

  transition: 0.15s ease;
}

.more-button:hover {
  background: #222;
  color: white;
}

@media (max-width: 1000px) {

  .ideas-grid {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 700px) {

  .idea-card {
    flex-direction: column;
  }

  .main-photo {
    width: 100%;
    height: 280px;
  }
}
</style>