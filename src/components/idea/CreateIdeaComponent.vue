<script setup>
import {onMounted, ref} from "vue";
import api from "@/api";
import {useRouter} from "vue-router";

const name = ref("")
const description = ref("")

const categories = ref([])

const selectedCategoryId = ref(null)

const CREATE_CATEGORY_VALUE = "create_new"

const newCategoryName = ref("")

const uploadedImages = ref([])

const loading = ref(false)

const error = ref("")
const success = ref("")

const nameError = ref()
const descriptionError = ref()
const idea = ref()

const loadCategories = async () => {
  try {

    const response =
        await api.get("/category/all")

    categories.value = response.data

  } catch (e) {

    console.log(e)

  }
}

const uploadImage = async (file) => {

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

const onImagesChange = async (event) => {

  const files = Array.from(event.target.files)

  for (const file of files) {

    try {
      const uploadedFileName =
          await uploadImage(file)

      uploadedImages.value.push({
        name: uploadedFileName,
        preview: URL.createObjectURL(file)
      })

    } catch (e) {
      console.log(e)
      error.value = "Ошибка загрузки изображения"
    }
  }
}

const removeImage = (index) => {
  uploadedImages.value.splice(index, 1)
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

const createIdea = async () => {

  loading.value = true
  error.value = ""
  success.value = ""

  try {
    if (!name.value.trim()) {
      error.value = "Введите название идеи"
      nameError.value = "Введите название идеи"
      loading.value = false
      return
    }
    if (!description.value.trim()) {
      error.value = "Введите описание идеи"
      descriptionError.value = "Введите описание идеи"
      loading.value = false
      return
    }
    if (!selectedCategoryId.value) {
      error.value = "Выберите категорию"
      loading.value = false
      return
    }
    if (uploadedImages.value.length === 0) {
      error.value = "Загрузите хотя бы одно изображение"
      loading.value = false
      return
    }
    let categoryId = selectedCategoryId.value
    if (selectedCategoryId.value === CREATE_CATEGORY_VALUE) {
      if (!newCategoryName.value.trim()) {
        error.value = "Введите название новой категории"
        loading.value = false
        return
      }
      const createdCategory =
          await createCategoryRequest()

      categoryId = createdCategory.id
    }

    const dto = {
      name: name.value,
      description: description.value,
      categoryId: categoryId,
      images: uploadedImages.value.map(i => i.name)
    }
    const response = await api.post(
        "/idea",
        dto
    )
    idea.value = response.data
    console.log(idea.value)
    success.value = "Идея успешно создана"

    name.value = ""
    description.value = ""
    selectedCategoryId.value = null
    newCategoryName.value = ""
    uploadedImages.value = []

  } catch (e) {
    if (e.response?.data) {
      error.value = e.response.data
    } else {
      error.value = "Ошибка создания идеи"
    }
  } finally {
    loading.value = false
  }
}

const checkName = () =>{
  if(!name.value || name.value === "") {
    nameError.value = "Введите название идеи"
  } else {
    nameError.value = undefined
  }
}

const checkDescr = () =>{
  if(!description.value || description.value === "") {
    descriptionError.value = "Введите описание идеи"
  } else {
    descriptionError.value = undefined
  }
}

const router = useRouter()
const openIdea = () => {
  router.push({
    name: "Idea",
    params: {
      ideaId: idea.value.id
    }
  });
};

onMounted(() => {
  loadCategories()
})

</script>

<template>

  <form class="container" @submit.prevent="createIdea">
    <h2>Создание идеи</h2>

    <label>Название идеи</label>
    <input v-model="name" type="text"  placeholder="Введите название идеи" @change="checkName">
    <div class="error">{{nameError}}</div>

    <label>Описание идеи</label>
    <textarea v-model="description"  placeholder="Введите описание идеи" @change="checkDescr"/>
    <div class="error">{{descriptionError}}</div>

    <label>Категория</label>
    <select v-model="selectedCategoryId" required>
      <option disabled :value="null">Выберите категорию</option>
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
      <label>Название новой категории</label>
      <input v-model="newCategoryName" type="text"  placeholder="Введите название категории">
    </div>

    <label>Изображения идеи</label>

    <input
        type="file"
        multiple
        accept="image/*"
        @change="onImagesChange"
    >
    <div class="images-container">

      <div
          v-for="(image, index) in uploadedImages"
          :key="image.name"
          class="image-card"
      >
        <img
            :src="image.preview"
            :alt="image.name"
            class="preview-image"
        >
        <button type="button" @click="removeImage(index)">удалить</button>
      </div>
    </div>

    <button type="submit" :disabled="loading">Создать идею</button>

    <div v-if="success" class="success">
      <div>{{ success }}</div>
      <button @click.prevent="openIdea">Перейти к идее</button>
    </div>

    <div v-if="error" class="error">{{ error }}</div>

  </form>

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