<script setup>
import {useCartStore} from '@/stores/cart.js'
import {onMounted, ref} from "vue";
import {baseUrl} from "@/main.js";
import api from "@/api.js"
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from "vue-router";

const cart = useCartStore()
const auth = useAuthStore();

// onMounted(() => {
//   console.log(cart.chosenConstr)
// })

let order = ref({
  productList: [],
  chosenConstructorList: []
})

const errorGet = ref()
const result = ref()
const message = ref()

const createOrder = () => {
  if (cart.totalCount > 0) {
    if (cart.products) {
      for (let item of cart.products) {
        order.value.productList.push({
          productId: item.id,
          count: item.quantity
        })
      }
    }

    if (cart.chosenConstr) {
      for (let item of cart.chosenConstr) {
        console.log(item)
        let elements = []
        for (let e of item.elements) {
          elements.push({
            elementId: e.elementId,
            chosenVariantId: e.chosenVariantId
          })
        }
        order.value.chosenConstructorList.push({
          constructorId: item.constructor.id,
          elements: elements,
          count: item.quantity
        })
      }
    }

    console.log(order.value)

    sendOrder()
  }
}

const sendOrder = async () => {
  try {
    const response = await api.post(baseUrl + "order", order.value);
    result.value = response.data;
    console.log(result.value)
    errorGet.value = undefined
    message.value = "Заказ создан"
    order.value = undefined
    cart.clearCart()
  } catch (err) {
    result.value = undefined
    errorGet.value = err.response.data
  }
}

const router = useRouter()
const openProduct = (productId) => {
  router.push({
    name: "Product",
    params: {
      productId: productId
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
  <h1>Корзина</h1>

  <div class="container" v-for="item in cart.products" :key="item.id">
    <div class="images">
      <img class="cart-photo" :src="item.photos?.[0]"
           :alt="item.name">
    </div>
    <div class="text-div">
      <h3 @click.prevent="openProduct(item.id)">{{ item.name }}</h3>
      <div>{{ item.cost }} ₽</div>

      <button @click="item.quantity--" :disabled="item.quantity <= 1">-</button>

      {{ item.quantity }}

      <button @click="item.quantity++">+</button>

      <button @click="cart.removeProductFromCart(item.id)">удалить</button>
    </div>
  </div>

  <div class="container" v-for="item in cart.chosenConstr" :key="item.id">
    <div class="images">
      <img class="cart-photo" :src="item.constructor.photo" :alt="item.constructor.name">
    </div>
    <div>
      <h3 @click.prevent="openConstructor(item.constructor.id)">{{ item.constructor.name }}</h3>

      <div v-for="e in item.elements">
        <a>{{ e.elementName }} - {{ e.variantName }}</a>
      </div>
      <div>{{ item.constructor.cost }} ₽</div>
      <button @click="item.quantity--" :disabled="item.quantity <= 1">-</button>

      {{ item.quantity }}

      <button @click="item.quantity++">+</button>

      <button @click="cart.removeConstructorFromCart(item.id)">удалить</button>
    </div>
  </div>

  <h2>Итого: {{ cart.totalPrice }} ₽</h2>

  <div class="help">Это тестовая версия приложения, создаваемый вами заказ не настоящий, он не будет изготовлен и оправлен, и платить за него не нужно</div>
  <button :disabled="cart.totalCount === 0 || !auth.isAuth" @click="createOrder">Оформить заказ</button>
  <div v-if="!auth.isAuth">Чтобы оформить заказ, нужно войти в систему</div>
  <div>{{ errorGet }}</div>
  <div>{{ message }}</div>
</template>
<style scoped>
.container {
  display: flex;
  gap: 12px;

  padding: 12px;
  border: 1px solid #eee;
  border-radius: 12px;

  margin-bottom: 12px;
}

.cart-photo {
  width: 120px;
  height: 120px;
  object-fit: scale-down;

  border: 1px solid #eee;
  border-radius: 8px;
  padding: 4px;
  background: #fff;
}

.images {
  flex-shrink: 0;
}

.text-div {
  flex: 1;
}

button {
  padding: 5px 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  margin: 4px;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>