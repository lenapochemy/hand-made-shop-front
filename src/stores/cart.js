import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useCartStore = defineStore('cart', () => {
    const products = ref([])
    const chosenConstr = ref([])
    let id = ref(0)

    const addProductToCart = (product) => {
        const existing = products.value.find(i => i.id === product.id)

        if (existing) {
            existing.quantity++
        } else {
            products.value.push({
                ...product,
                quantity: 1
            })
        }
    }
    const addConstrToCart = (constructor) => {
            chosenConstr.value.push({
                ...constructor,
                id: id.value,
                quantity: 1
            })
        id.value++
    }

    const removeProductFromCart = (productId) => {
        products.value = products.value.filter(i => i.id !== productId)
    }
    const removeConstructorFromCart = (constructorId) => {
        chosenConstr.value = chosenConstr.value.filter(i => i.id !== constructorId)
    }

    const changeProductQuantity = (productId, qty) => {
        const item = products.value.find(i => i.id === productId)
        if (item) item.quantity = qty
    }
    const changeConstructorQuantity = (constructorId, qty) => {
        const item = chosenConstr.value.find(i => i.id === constructorId)
        if (item) item.quantity = qty
    }

    const clearCart = () => {
        products.value = []
        chosenConstr.value = []
    }

    const totalCount = computed(() =>
        products.value.reduce((sum, item) => sum + item.quantity, 0) +
        chosenConstr.value.reduce((sum, item) => sum + item.quantity, 0)
    )

    const totalPrice = computed(() =>
        products.value.reduce(
            (sum, item) => sum + item.cost * item.quantity,
            0
        ) +
        chosenConstr.value.reduce(
            (sum, item) => sum + item.constructor.cost * item.quantity,
            0
        )
    )

    return {
        products,
        chosenConstr,
        addProductToCart,
        addConstrToCart,
        removeProductFromCart,
        removeConstructorFromCart,
        changeProductQuantity,
        changeConstructorQuantity,
        clearCart,
        totalCount,
        totalPrice
    }
})