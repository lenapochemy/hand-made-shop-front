<script setup>
import {onMounted, ref} from "vue";
import api from "@/api";
import {useAuthStore} from "@/stores/auth.js";
import {baseUrl} from "@/main.js";
import {useRouter} from "vue-router";

const auth = useAuthStore()

const MAX_ELEMENTS = 20
const MAX_VARIANTS = 20

const CREATE_CATEGORY_VALUE = "create_category"
const CREATE_MATERIAL_VALUE = "create_material"

const name = ref("")
const description = ref("")
const cost = ref()
const productId = ref(null)

const constructorPhoto = ref("")
const constructorPhotoPreview = ref("")

const categories = ref([])
const selectedCategoryId = ref(null)
const newCategoryName = ref("")

const nameError = ref()
const descriptionError = ref()
const costError = ref()
const categoryError = ref()

const materials = ref([])

const elements = ref([
  {
    name: "",
    description: "",
    photo: "",
    photoPreview: "",
    variants: [
      {
        name: "",
        materialId: null,
        newMaterial: {
          name: "",
          color: ""
        },
        photo: "",
        photoPreview: ""
      }
    ]
  }
])

const loading = ref(false)
const error = ref("")
const success = ref("")

const products = ref([])
const constructorId = ref()

const loadProducts = async () => {
  try {
    const shopId = auth.user.shopId
    const response = await api.get(baseUrl + `product/shop/${shopId}`
    )
    products.value = response.data
  } catch (e) {
    console.log(e)
  }
}

const loadCategories = async () => {

  try {
    const response = await api.get("/category/all")
    categories.value = response.data
  } catch (e) {
    console.log(e)
  }
}


const loadMaterials = async () => {
  try {
    const response = await api.get("/material/my")
    materials.value = response.data
  } catch (e) {
    console.log(e)
  }
}


const uploadPhoto = async (file) => {
  const formData = new FormData()
  formData.append("file", file)
  const response = await api.post(
      "/image",
      formData,
      {
        headers: {
          "Content-Type":
              "multipart/form-data"
        }
      }
  )
  return response.data
}

const checkName = () => {
  if (!name.value || name.value === "") {
    nameError.value = "Введите название изделия"
  } else {
    nameError.value = undefined
  }
}

const checkDescr = () => {
  if (!description.value || description.value === "") {
    descriptionError.value = "Введите описание изделия"
  } else {
    descriptionError.value = undefined
  }
}

const checkCost = () => {
  if (!cost.value || cost.value === "" || cost.value === 0) {
    costError.value = "Введите цену изделия"
  } else {
    costError.value = undefined
  }
}

const onConstructorPhotoChange =
    async (event) => {
      const file = event.target.files[0]
      if (!file) return
      try {
        const uploaded = await uploadPhoto(file)
        constructorPhoto.value = uploaded
        constructorPhotoPreview.value =
            URL.createObjectURL(file)

      } catch (e) {
        error.value = "Ошибка загрузки фото"
      }
    }


const onElementPhotoChange =
    async (event, element) => {
      const file = event.target.files[0]
      if (!file) return
      try {
        const uploaded = await uploadPhoto(file)
        element.photo = uploaded
        element.photoPreview = URL.createObjectURL(file)

      } catch (e) {
        error.value = "Ошибка загрузки фото"
      }
    }


const onVariantPhotoChange =
    async (event, variant) => {

      const file = event.target.files[0]
      if (!file) return
      try {
        const uploaded = await uploadPhoto(file)
        variant.photo = uploaded

        variant.photoPreview =
            URL.createObjectURL(file)
      } catch (e) {
        error.value = "Ошибка загрузки фото"
      }
    }


const removeConstructorPhoto = () => {
  constructorPhoto.value = ""
  constructorPhotoPreview.value = ""
}


const removeElementPhoto = (element) => {
  element.photo = ""
  element.photoPreview = ""
}


const removeVariantPhoto = (variant) => {
  variant.photo = ""
  variant.photoPreview = ""
}


const createCategory = async () => {
  const response =
      await api.post(
          "/category",
          {
            name:
            newCategoryName.value
          }
      )
  return response.data
}


const createMaterial = async (material) => {
  const response =
      await api.post(
          "/material",
          {
            name: material.name,
            color: material.color
          }
      )
  return response.data
}


const addElement = () => {
  if (elements.value.length >= MAX_ELEMENTS) {
    return
  }
  elements.value.push({
    name: "",
    description: "",
    photo: "",
    photoPreview: "",
    variants: [
      {
        name: "",
        materialId: null,
        newMaterial: {
          name: "",
          color: ""
        },
        photo: "",
        photoPreview: ""
      }
    ]
  })
}

const removeElement = (index) => {
  elements.value.splice(index, 1)
}

const addVariant = (element) => {
  if (element.variants.length >= MAX_VARIANTS) {
    return
  }
  element.variants.push({
    name: "",
    materialId: null,
    newMaterial: {
      name: "",
      color: ""
    },
    photo: "",
    photoPreview: ""
  })
}

const removeVariant =
    (element, index) => {
      element.variants.splice(index, 1)
    }

const createConstructor = async () => {
  loading.value = true
  error.value = ""
  success.value = ""
  try {
    if (!name.value.trim()) {
      error.value = "Введите название"
      return
    }

    if (!description.value.trim()) {
      error.value = "Введите описание"
      return
    }

    if (!cost.value) {
      error.value = "Введите цену"
      return
    }

    let categoryId = selectedCategoryId.value
    if (selectedCategoryId.value === CREATE_CATEGORY_VALUE) {
      if (!newCategoryName.value.trim()) {
        error.value = "Введите название категории"
        return
      }
      const category = await createCategory()

      categoryId = category.id
    }
    if (!categoryId) {
      error.value = "Выберите категорию"
      return
    }

    if (!constructorPhoto.value) {
      error.value = "Загрузите фотографию изделия"
      return
    }

    const preparedElements = []

    for (const element of elements.value) {
      if (!element.name.trim()) {
        error.value = "Заполните название элемента"
        return
      }

      if (!element.description.trim()) {
        error.value = "Заполните описание элемента"
        return
      }

      if (!element.photo) {
        error.value = "Загрузите фотографии для всех элементов"
        return
      }
      const preparedVariants = []

      for (const variant of element.variants) {
        if (!variant.name.trim()) {
          error.value = "Заполните название варианта"
          return
        }

        let materialId = variant.materialId

        if (variant.materialId === CREATE_MATERIAL_VALUE
        ) {
          if (!variant.newMaterial.name.trim()) {
            error.value = "Введите название материала"
            return
          }

          if (!variant.newMaterial.color.trim()) {
            error.value = "Введите цвет материала"
            return
          }
          const createdMaterial = await createMaterial(variant.newMaterial)
          materialId = createdMaterial.id
        }

        if (!materialId) {
          error.value = "Выберите материал для варианта"
          return
        }

        if (!variant.photo) {
          error.value = "Загрузите фотографии для всех вариантов"
          return
        }
        preparedVariants.push({
          name: variant.name,
          materialId: materialId,
          photo: variant.photo
        })
      }

      preparedElements.push({
        name: element.name,
        description: element.description,
        photo: element.photo,
        variants: preparedVariants
      })
    }


    const dto = {
      name: name.value,
      description: description.value,

      productId: productId.value || null,
      photo: constructorPhoto.value,
      categoryId: categoryId,
      cost: cost.value,
      elements: preparedElements
    }

    const response = await api.post(
        "/constructor",
        dto
    )
    constructorId.value = response.data.id
    success.value = "Конструктор создан"

  } catch (e) {

    console.log(e)
    if (e.response?.data) {
      error.value = e.response.data
    } else {
      error.value = "Ошибка создания"
    }

  } finally {
    loading.value = false
  }
}

const router = useRouter()

const openConstructor = () => {
  router.push({
    name: "Constructor",
    params: {
      constructorId: constructorId.value
    }
  });
};

onMounted(() => {
  loadCategories()
  loadMaterials()
  loadProducts()
})

</script>

<template>

  <div v-if="auth.isAuth" class="container">
    <h2>Создание конструктора</h2>

    <label>Название</label>
    <input v-model="name" placeholder="Название конструктора" required @change="checkName">
    <div class="error">{{ nameError }}</div>

    <label>Описание</label>
    <textarea v-model="description" placeholder="Описание конструктора" required @change="checkDescr"/>
    <div class="error">{{ descriptionError }}</div>

    <label>Цена</label>
    <input v-model="cost" type="number" min="1" placeholder="Цена" required @change="checkCost">
    <div class="error">{{ costError }}</div>

    <label>Связанный товар</label>
    <div class="help">
      Можно привязать конструктор к существующему товару из вашего магазина
    </div>

    <select v-model="productId">
      <option :value="null">Не привязывать</option>
      <option v-for="product in products" :key="product.id" :value="product.id">
        {{ product.name }}
      </option>
    </select>
    <hr>

    <label>Категория</label>
    <select v-model="selectedCategoryId">
      <option :value="null">Выберите категорию</option>
      <option
          v-for="cat in categories"
          :key="cat.id"
          :value="cat.id"
      >
        {{ cat.name }}
      </option>

      <option :value="CREATE_CATEGORY_VALUE">
        Создать новую категорию
      </option>

    </select>

    <div v-if="selectedCategoryId ===CREATE_CATEGORY_VALUE">
      <input v-model="newCategoryName" placeholder="Название категории">
    </div>

    <hr>

    <label>Фото изделия</label>

    <input type="file" accept="image/*" @change="onConstructorPhotoChange">

    <div v-if="constructorPhotoPreview" class="preview-block">

      <img :src="constructorPhotoPreview" class="preview-image" alt="preview">
      <button @click="removeConstructorPhoto">
        удалить
      </button>

    </div>

    <hr>
    <h3>Элементы</h3>
    <div class="help">Можно добавить максимум 20 элементов в изделии, которые можно изменить</div>

    <div v-for="(element, elementIndex) in elements" :key="elementIndex" class="element-block">
      <h4>Элемент {{ elementIndex + 1 }}</h4>

      <label>Название элемента</label>

      <input v-model="element.name" placeholder="Название">

      <label>Описание элемента</label>

      <textarea v-model="element.description" placeholder="Описание"/>

      <label>Фото элемента</label>

      <input
          type="file"
          accept="image/*"
          @change="
            onElementPhotoChange(
              $event,
              element
            )
          "
      >

      <div v-if="element.photoPreview" class="preview-block">
        <img
            :src="
              element.photoPreview
            "
            class="preview-image"
            alt="preview"
        >

        <button @click="removeElementPhoto(element)">
          Удалить
        </button>

      </div>

      <hr>

      <h4>Варианты</h4>
      <div class="help">Можно добавить максимум 20 вариантов для каждого элемента</div>
      <div class="variants-grid">
        <div v-for="(variant,variantIndex) in element.variants"
             :key="variantIndex"
             class="variant-block"
        >

          <label>Название варианта</label>

          <input v-model="variant.name" placeholder="Название варианта">

          <label>Материал</label>

          <select v-model="variant.materialId">

            <option :value="null">Выберите материал</option>

            <option
                v-for="mat in materials"
                :key="mat.id"
                :value="mat.id"
            >
              {{ mat.name }}
              {{ mat.color }}
            </option>

            <option :value="CREATE_MATERIAL_VALUE">
              Создать новый материал
            </option>

          </select>

          <div v-if="variant.materialId ===CREATE_MATERIAL_VALUE">
            <input v-model="variant.newMaterial.name" placeholder="Название материала">
            <input v-model="variant.newMaterial.color" placeholder="Цвет материала">
          </div>

          <label>Фото варианта</label>

          <input
              type="file"
              accept="image/*"
              @change="
              onVariantPhotoChange(
                $event,
                variant
              )
            "
          >

          <div v-if="variant.photoPreview" class="preview-block">
            <img :src="variant.photoPreview" class="preview-image" alt="preview">
            <button @click="removeVariantPhoto(variant)">
              Удалить
            </button>

          </div>

          <button @click="removeVariant(element,variantIndex)"
                  v-if="element.variants.length > 1">
            Удалить вариант
          </button>

        </div>
      </div>

      <button @click="addVariant(element)"
              v-if="element.variants.length <MAX_VARIANTS"
      >
        Добавить вариант
      </button>

      <hr>

      <button @click="removeElement(elementIndex)"
              v-if="elements.length > 1">
        Удалить элемент
      </button>

    </div>

    <button @click="addElement" v-if="elements.length <MAX_ELEMENTS">
      Добавить элемент
    </button>

    <hr>

    <button @click="createConstructor" :disabled="loading">
      Создать конструктор
    </button>

    <div v-if="success" class="success">
      {{ success }}
      <button @click.prevent="openConstructor">Перейти к конструктору</button>
    </div>

    <div v-if="error" class="error">
      {{ error }}
    </div>

  </div>

  <div v-else>Вы не вошли в систему</div>

</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 700px;
}

input, textarea, select {
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

textarea {
  resize: vertical;
}

label {
  font-weight: 500;
}

button {
  padding: 6px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  width: fit-content;
}

button:hover {
  border-color: #999;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.help {
  font-size: 12px;
  color: #666;
}

.error {
  color: #d33;
  font-size: 13px;
}

.success {
  color: #2e7d32;
  font-size: 13px;
}


.preview-image {
  width: 140px;
  height: 140px;
  object-fit: cover;

  border-radius: 10px;
  border: 1px solid #ddd;
}

.element-block {
  display: flex;
  flex-direction: column;
  gap: 10px;

  padding: 18px;

  border: 1px solid #ddd;
  border-radius: 14px;

  background: #fafafa;
}

.element-block {
  overflow: hidden;
}

.variants-grid {
  display: grid;

  grid-template-columns: repeat(
      auto-fit,
      minmax(260px, 1fr)
  );

  gap: 14px;

  width: 100%;
}

.variant-block {
  display: flex;
  flex-direction: column;

  gap: 10px;

  padding: 14px;

  border: 1px solid #d6d6d6;
  border-radius: 12px;

  background: #fff;

  min-width: 0;
  box-sizing: border-box;
}

.variant-block .preview-image {
  width: 100%;
  max-width: 140px;
  height: 120px;

  object-fit: cover;
}

input[type="file"] {
  font-size: 13px;
}

input[type="file"]::file-selector-button {
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

input[type="file"]::file-selector-button:hover {
  border-color: #999;
}
</style>