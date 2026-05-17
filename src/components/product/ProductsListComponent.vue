<script setup>
import {useRouter} from "vue-router";
import {onMounted} from "vue";
import {computed, ref} from "vue";

const props = defineProps({
  products: [Object]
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

const openProduct = (productId) => {
  router.push({
    name: "Product",
    params: {
      productId: productId
    }
  });
};

const visibleCount = ref(6)

const visibleProducts = computed(() => {
  return props.products.slice(0, visibleCount.value)
})

const showMore = () => {
  visibleCount.value += 6
}

</script>

<template>
  <div>
    <div class="products-grid">
      <div class="product-card" v-for="prod in visibleProducts" :key="prod.id">

        <div class="img-div">
          <img class="main-photo" :src="prod.photos?.[0]" :alt="prod.name">
        </div>

        <div class="text-div">
          <a class="name" @click.prevent="openProduct(prod.id)">{{ prod.name }}</a>

          <div class="descr">{{ prod.description }}</div>

          <div class="bottom-info">
            <div class="meta">
              <a class="category">{{ prod.category.name }}</a>
              <a class="shop" @click.prevent="openShop(prod.shopId)">
                {{ prod.shopName }}
              </a>
            </div>
            <div class="cost">{{ prod.cost }} ₽</div>
          </div>
        </div>
      </div>
    </div>

    <div class="more-wrapper">
      <button
          v-if="visibleCount < products.length"
          class="more-button"
          @click="showMore"
      >
        Показать ещё
      </button>

    </div>

  </div>
</template>
<style scoped>

.products-grid {
  display: grid;

  grid-template-columns:
      repeat(2, minmax(0, 1fr));

  gap: 20px;
}

.product-card {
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
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
}

.bottom-info {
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

.cost {
  font-size: 22px;
  font-weight: 600;

  color: #111;

  white-space: nowrap;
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

  .products-grid {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 700px) {

  .product-card {
    flex-direction: column;
  }

  .main-photo {
    width: 100%;
    height: 280px;
  }

}

</style>