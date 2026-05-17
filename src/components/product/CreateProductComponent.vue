<script setup>
import {onMounted, ref} from "vue";
import api from "@/api";
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from "vue-router";

const fileInput = ref(null)

const auth = useAuthStore();

const name = ref("")
const nameError = ref()
const description = ref("")
const descriptionError = ref()
const repeatIsPossible = ref(false)
const count = ref(1)
const cost = ref()
const costError = ref()

const categories = ref([])
const selectedCategoryId = ref(null)
const categoryError = ref()

const CREATE_CATEGORY_VALUE = "create_new"
const newCategoryName = ref("")

const materials = ref([])

const selectedMaterials = ref([
  null
])

const newMaterials = ref([])

const uploadedPhotoNames = ref([])
const uploadedPhotosPreview = ref([])

const loading = ref(false)
const error = ref("")
const success = ref("")
const product = ref()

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
          "Content-Type": "multipart/form-data"
        }
      }
  )

  return response.data
}

const onPhotoChange = async (event) => {

  const files = Array.from(event.target.files)

  for (const file of files) {

    try {

      const uploadedName =
          await uploadPhoto(file)

      uploadedPhotoNames.value.push(uploadedName)

      uploadedPhotosPreview.value.push({
        name: uploadedName,
        preview: URL.createObjectURL(file)
      })

    } catch (e) {

      console.log(e)
      error.value = "Ошибка загрузки фото"

    }
  }
}

const removePhoto = (index) => {
  uploadedPhotoNames.value.splice(index, 1)
  uploadedPhotosPreview.value.splice(index, 1)
}
const createCategoryRequest = async () => {

  const response = await api.post(
      "/category",
      {
        name: newCategoryName.value
      }
  )
  return response.data
}

const createMaterialRequest = async (material) => {

  const response = await api.post(
      "/material",
      {
        name: material.name,
        color: material.color
      }
  )
  return response.data
}

const addMaterialSelect = () => {
  selectedMaterials.value.push(null)
}

const removeMaterialSelect = (index) => {
  selectedMaterials.value.splice(index, 1)
}

const addNewMaterialForm = () => {

  newMaterials.value.push({
    name: "",
    color: ""
  })

}

const removeNewMaterialForm = (index) => {
  newMaterials.value.splice(index, 1)
}

const createProduct = async () => {

  loading.value = true
  error.value = ""
  success.value = ""

  try {

    if(!name.value || name.value === "") {
      nameError.value = "Введите название изделия"
      error.value = "Введите название изделия"
      return
    }

    if(!description.value || description.value === "") {
      descriptionError.value = "Введите описание изделия"
      error.value = "Введите описание изделия"
      return
    }

    if(!cost.value || cost.value === "" || cost.value === 0) {
      costError.value = "Введите цену изделия"
      error.value = "Введите цену изделия"
      return
    }

    let categoryId = selectedCategoryId.value

    if (selectedCategoryId.value === CREATE_CATEGORY_VALUE) {

      if (!newCategoryName.value.trim()) {
        error.value = "Введите название категории"
        loading.value = false
        return
      }

      const createdCategory =
          await createCategoryRequest()

      categoryId = createdCategory.id
    } else {
      if(!selectedCategoryId.value) {
        categoryError.value = "Выберите категорию или создайте новую"
        error.value = "Выберите категорию или создайте новую"
        return
      }
    }

    const materialIds = [

      ...selectedMaterials.value
          .filter(i => i !== null)

    ]

    for (const mat of newMaterials.value) {

      if (
          mat.name.trim() &&
          mat.color.trim()
      ) {

        const createdMaterial =
            await createMaterialRequest(mat)

        materialIds.push(createdMaterial.id)

      }

    }

    if (materialIds.length === 0) {
      error.value = "Добавьте хотя бы один материал"
      loading.value = false
      return
    }

    if (uploadedPhotoNames.value.length === 0) {
      error.value = "Загрузите хотя бы одну фотографию"
      loading.value = false
      return
    }

    const dto = {
      name: name.value,
      description: description.value,
      repeatIsPossible: repeatIsPossible.value,
      count: count.value,
      categoryId: categoryId,
      materialList: materialIds,
      photos: uploadedPhotoNames.value,
      cost: cost.value
    }

    const response = await api.post(
        "/product",
        dto
    )
    product.value = response.data
    console.log(product.value)
    success.value = "Товар успешно создан"

    name.value = ""
    description.value = ""
    repeatIsPossible.value = false
    count.value = 1
    cost.value = 0
    selectedCategoryId.value = null
    newCategoryName.value = ""
    selectedMaterials.value = [null]
    newMaterials.value = []
    uploadedPhotoNames.value = []
    uploadedPhotosPreview.value = []

    nameError.value = undefined
    descriptionError.value = undefined
    costError.value = undefined
    categoryError.value = undefined

  } catch (e) {
    if (e.response?.data) {
      error.value = e.response.data
    } else {
      error.value = "Ошибка создания товара"
    }

  } finally {
    loading.value = false
  }
}

const checkName = () =>{
  if(!name.value || name.value === "") {
    nameError.value = "Введите название изделия"
  } else {
    nameError.value = undefined
  }
}

const checkDescr = () =>{
  if(!description.value || description.value === "") {
    descriptionError.value = "Введите описание изделия"
  } else {
    descriptionError.value = undefined
  }
}

const checkCost = () =>{
  if(!cost.value || cost.value === "" || cost.value === 0) {
    costError.value = "Введите цену изделия"
  } else {
    costError.value = undefined
  }
}

const router = useRouter()

const openProduct = () => {
  router.push({
    name: "Product",
    params: {
      productId: product.value.id
    }
  });
};


onMounted(() => {
  loadCategories()
  loadMaterials()
})
</script>

<template>

  <div v-if="auth.isAuth" class="container">

    <h2>Создание товара</h2>

    <label>Название товара</label>
    <input v-model="name" placeholder="Введите название" @change="checkName">
    <div class="error">{{nameError}}</div>

    <label>Описание</label>
    <div class="help">Опишите изделие</div>
    <textarea v-model="description" placeholder="Введите описание" @change="checkDescr"/>
    <div class="error">{{descriptionError}}</div>

    <label>Цена</label>
    <input v-model="cost" type="number" min="1" placeholder="Введите цену" @change="checkCost">
    <div class="error">{{costError}}</div>

    <label>Количество</label>

    <input
        v-model="count"
        type="number"
        min="1"
        placeholder="Введите количество"
    >

    <label class="checkbox-label">
      <input v-model="repeatIsPossible" type="checkbox">
      Повтор изделия возможен
    </label>

    <hr>

    <label>Категория</label>
    <div class="help">Выберите категорию изделия, если подходящей категории нет, создайте новую.</div>
    <select v-model="selectedCategoryId">
      <option :value="null">
        Выберите категорию
      </option>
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

    <div v-if="selectedCategoryId === CREATE_CATEGORY_VALUE">
      <label>Создать новую категорию</label>

      <input
          v-model="newCategoryName"
          placeholder="Введите название категории"
      >
    </div>
    <div class="error">{{categoryError}}</div>

    <hr>

    <h3>Материалы</h3>
    <div class="help">Добавьте список материалов, использованных в изделии.
      Вы можете выбрать материалы из уже добавленных вами ранее или добавить новые.</div>
    <div v-if="materials.length > 0">
    <div
        v-for="(selected, index) in selectedMaterials"
        :key="index"
        class="material-row"
    >

      <select v-model="selectedMaterials[index]">
        <option :value="null">Выберите материал</option>
        <option
            v-for="mat in materials"
            :key="mat.id"
            :value="mat.id"
        >
          {{ mat.name }} {{ mat.color }}
        </option>
      </select>

      <button
          @click="removeMaterialSelect(index)"
          v-if="selectedMaterials.length > 1"
      >
        удалить
      </button>
    </div>

    <button @click="addMaterialSelect">Добавить материал</button>
    </div>
    <div v-else>У вас нет добавленных материалов, создайте новые</div>
    <hr>

    <h3>Добавить новый материал</h3>

    <div
        v-for="(mat, index) in newMaterials"
        :key="index"
        class="new-material"
    >
      <label>Название материала</label>
      <input
          v-model="mat.name"
          placeholder="Название"
      >

      <label>Цвет материала</label>

      <input
          v-model="mat.color"
          placeholder="Цвет"
      >

      <button @click="removeNewMaterialForm(index)">
        удалить
      </button>

    </div>

    <button @click="addNewMaterialForm">Добавить материал</button>

    <hr>

    <label>Фотографии товара</label>

<!--    <input-->
<!--        type="file"-->
<!--        multiple-->
<!--        accept="image/*"-->
<!--        @change="onPhotoChange"-->
<!--    >-->
    <input
        ref="fileInput"
        type="file"
        multiple
        accept="image/*"
        class="hidden-input"
        @change="onPhotoChange"
    />

    <button
        type="button"
        @click="fileInput.click()"
    >
      Выбрать фотографии
    </button>

    <div class="photos-container">

      <div
          v-for="(photo, index) in uploadedPhotosPreview"
          :key="photo.name"
          class="photo-card"
      >

        <img
            :src="photo.preview"
            :alt="photo.name"
            class="preview-image"
        >

<!--        <div class="photo-name">-->
<!--          {{ photo.name }}-->
<!--        </div>-->

        <button
            type="button"
            @click="removePhoto(index)"
        >
          удалить
        </button>

      </div>

    </div>

    <button :disabled="loading" @click="createProduct">
      Создать товар
    </button>

    <div v-if="success" class="success">
      <div>{{ success }}</div>
      <button @click.prevent="openProduct">Перейти к товару</button>
    </div>

    <div v-if="error" class="error">{{ error }}</div>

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
.images-container,
.photos-container {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.image-card,
.photo-card {
  width: 140px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.preview-image {
  width: 140px;
  height: 140px;
  object-fit: cover;

  border-radius: 10px;
  border: 1px solid #ddd;
}
.element-block,
.variant-block,
.material-row,
.new-material {
  display: flex;
  flex-direction: column;
  gap: 8px;

  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

hr {
  border: none;
  border-top: 1px solid #eee;
}

.variant-block {
  width: 100%;
}

.variant-block .preview-image {
  width: 120px;
  height: 120px;
}

.hidden-input {
  display: none;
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