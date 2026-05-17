<script setup>
import {useRouter} from "vue-router";
import {computed, ref} from "vue";

const props = defineProps({
  constructors: [Object]
})

const visibleCount = ref(6)

const visibleConstructors = computed(() => {
  return props.constructors.slice(0, visibleCount.value)
})

const showMore = () => {
  visibleCount.value += 6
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

const openConstructor = (constructorId) => {
  router.push({
    name: "Constructor",
    params: {
      constructorId: constructorId
    }
  });
};
</script>

<template>

  <div class="constructors-list">

    <div class="constructor-card" v-for="constr in visibleConstructors" :key="constr.id">
      <div class="img-div">
        <img class="main-photo" :src="constr.photo" :alt="constr.name">
      </div>

      <div class="text-div">
        <div class="name" @click.prevent="openConstructor(constr.id)">
          {{ constr.name }}
        </div>

        <div class="descr">{{ constr.description }}</div>

        <div class="bottom-line">
          <div class="meta">
          <a class="category">{{ constr.categoryName }}</a>
          <a class="shop" @click.prevent="openShop(constr.shopId)">
            {{ constr.shopName }}
          </a>
          </div>
          <div class="cost">{{ constr.cost }} ₽</div>

        </div>
      </div>
    </div>

    <button v-if="visibleCount < constructors.length" class="show-more" @click="showMore">
      Показать ещё
    </button>

  </div>

</template>

<style scoped>

.constructors-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding: 24px;
}

.constructor-card {
  display: flex;
  gap: 18px;
  border: 1px solid #dddddd;
  background: white;
  padding: 18px;
  transition: 0.15s;
}

.constructor-card:hover {
  border-color: #bdbdbd;
}

.img-div {
  flex-shrink: 0;
}

.main-photo {
  width: 180px;
  height: 180px;
  object-fit: cover;
  background: #f5f5f5;
}

.text-div {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 12px;
  min-width: 0;
}

.name {
  font-size: 22px;
  font-weight: 600;
  cursor: pointer;
  width: fit-content;
}

.name:hover {
  text-decoration: underline;
}

.descr {
  color: #444;
  line-height: 1.5;
  flex: 1;
}

.bottom-line {
  margin-top: auto;

  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  gap: 12px;
}

.meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.category {
  color: #777;
  font-size: 14px;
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

.cost {
  font-size: 22px;
  font-weight: 600;

  color: #111;

  white-space: nowrap;
}
.show-more {
  width: fit-content;
  padding: 12px 18px;
  border: 1px solid #cfcfcf;
  background: white;
  cursor: pointer;
  font-size: 14px;
}

.show-more:hover {
  background: #f5f5f5;
}

@media (max-width: 900px) {
  .constructors-list {
    grid-template-columns: 1fr;
    padding: 16px;
  }
}

@media (max-width: 700px) {
  .constructor-card {
    flex-direction: column;
  }
  .main-photo {
    width: 100%;
    height: 240px;
  }
  .bottom-line {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>