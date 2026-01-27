<script setup>
import { ref, watch, computed } from 'vue';

const props = defineProps({
  isOpen: Boolean,
  productToEdit: Object 
});

const emit = defineEmits(['close', 'save']);

const errors = ref({}); 

const newFeatureInput = ref('');
const form = ref({
  name: '',
  brand: '',
  price: 0,
  description: '',
  imageUrl: '',
  stock: { quantity: 0, warehouse: '' },
  category: { name: 'Parfumuri', id: '' },
  features: [] 
});

const isEditMode = computed(() => !!props.productToEdit);
const modalTitle = computed(() => isEditMode.value ? 'Editează Produsul' : 'Adaugă Produs Nou');

const validateForm = () => {
  errors.value = {}; []
  let isValid = true;

  if (!form.value.name || form.value.name.trim().length < 3) {
    errors.value.name = "Numele trebuie să aibă minim 3 caractere.";
    isValid = false;
  }

  if (!form.value.price || form.value.price <= 0) {
    errors.value.price = "Prețul trebuie să fie mai mare decât 0.";
    isValid = false;
  }

  if (form.value.stock.quantity === undefined || form.value.stock.quantity < 0) {
    errors.value.stock = "Stocul nu poate fi negativ.";
    isValid = false;
  }

  if (form.value.imageUrl && !form.value.imageUrl.match(/^https?:\/\/.+/)) {
    errors.value.imageUrl = "URL-ul imaginii trebuie să înceapă cu http:// sau https://";
    isValid = false;
  }

  return isValid;
};

const addFeature = () => {
  const val = newFeatureInput.value.trim();
  if (val && !form.value.features.includes(val)) {
    form.value.features.push(val);
  }
  newFeatureInput.value = '';
};

const removeFeature = (index) => {
  form.value.features.splice(index, 1);
};

watch(() => props.productToEdit, (newVal) => {
  errors.value = {}; 
  if (newVal) {
    form.value = {
      ...newVal,
      price: Number(newVal.price) || 0,
      stock: {
        quantity: newVal.stock?.quantity ? Number(newVal.stock.quantity) : 0,
        warehouse: newVal.stock?.warehouse || ''
      },
      category: {
        name: newVal.category?.name || 'Parfumuri',
        id: newVal.category?.id || 'auto-gen'
      },
      features: Array.isArray(newVal.category?.features) ? [...newVal.category.features] : []
    };
  } else {
    form.value = {
      name: '', brand: '', price: 0, description: '', imageUrl: '',
      stock: { quantity: 10, warehouse: '' },
      category: { name: 'Parfumuri', id: crypto.randomUUID() },
      features: []
    };
    newFeatureInput.value = '';
  }
});

const handleSubmit = () => {
  if (!validateForm()) {
    return;
  }

  const payload = {
    ...form.value,
    price: parseFloat(form.value.price),
    stock: {
      quantity: parseInt(form.value.stock.quantity) || 0,
      warehouse: form.value.stock.warehouse || 'Depozit Central'
    },
    category: {
      name: form.value.category.name,
      id: form.value.category.id || crypto.randomUUID(),
      features: form.value.features 
    }
  };
  delete payload.features; 

  emit('save', payload);
};
</script>

<template>
  <dialog class="modal" :class="{ 'modal-open': isOpen }">
    <div class="modal-box w-11/12 max-w-3xl">
      <h3 class="font-bold text-2xl mb-6 border-b pb-2">{{ modalTitle }}</h3>
      
      <form @submit.prevent="handleSubmit" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div class="form-control col-span-2">
          <label class="label">
            <span class="label-text font-semibold">Nume Produs <span class="text-error">*</span></span>
          </label>
          <input 
            v-model="form.name" 
            type="text" 
            class="input input-bordered w-full"
            :class="{ 'input-error': errors.name }" 
          />
          <span v-if="errors.name" class="text-error text-xs mt-1">{{ errors.name }}</span>
        </div>

        <div class="form-control">
          <label class="label"><span class="label-text font-semibold">Brand</span></label>
          <input v-model="form.brand" type="text" class="input input-bordered w-full" />
        </div>

        <div class="form-control">
          <label class="label"><span class="label-text font-semibold">Categorie</span></label>
          <select v-model="form.category.name" class="select select-bordered w-full">
            <option value="Parfumuri">Parfumuri</option>
            <option value="Eau de Parfum">Eau de Parfum</option>
            <option value="Eau de Toilette">Eau de Toilette</option>
            <option value="Seturi Cadou">Seturi Cadou</option>
            <option value="Testere">Testere</option>
          </select>
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Preț (RON) <span class="text-error">*</span></span>
          </label>
          <input 
            v-model.number="form.price" 
            type="number" step="0.01" 
            class="input input-bordered w-full no-spinner"
            :class="{ 'input-error': errors.price }"
          />
          <span v-if="errors.price" class="text-error text-xs mt-1">{{ errors.price }}</span>
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text font-semibold">Cantitate Stoc <span class="text-error">*</span></span>
          </label>
          <input 
            v-model.number="form.stock.quantity" 
            type="number" 
            class="input input-bordered w-full no-spinner"
            :class="{ 'input-error': errors.stock }"
          />
          <span v-if="errors.stock" class="text-error text-xs mt-1">{{ errors.stock }}</span>
        </div>

        <div class="form-control">
          <label class="label"><span class="label-text font-semibold">Depozit</span></label>
          <input 
            v-model="form.stock.warehouse" 
            type="text" 
            placeholder="Ex: Bonnieton" 
            class="input input-bordered w-full" 
          />
        </div>

        <div class="form-control col-span-2 bg-base-200 p-4 rounded-lg">
          <label class="label pt-0"><span class="label-text font-bold">Caracteristici</span></label>
          <div class="flex gap-2 mb-3">
            <input 
              v-model="newFeatureInput"
              @keydown.enter.prevent="addFeature"
              type="text" 
              placeholder="Scrie și apasă Enter" 
              class="input input-bordered w-full input-sm" 
            />
            <button type="button" @click="addFeature" class="btn btn-sm btn-secondary text-white">+</button>
          </div>
          <div class="flex flex-wrap gap-2">
            <div v-for="(feat, index) in form.features" :key="index" class="badge badge-primary gap-2 p-3 text-white">
              {{ feat }}
              <button type="button" @click="removeFeature(index)" class="btn btn-xs btn-circle btn-ghost text-white">✕</button>
            </div>
          </div>
        </div>

        <div class="form-control col-span-2">
          <label class="label"><span class="label-text font-semibold">URL Imagine</span></label>
          <input 
            v-model="form.imageUrl" 
            type="url" 
            class="input input-bordered w-full" 
            :class="{ 'input-error': errors.imageUrl }"
            placeholder="https://..." 
          />
          <span v-if="errors.imageUrl" class="text-error text-xs mt-1">{{ errors.imageUrl }}</span>
        </div>

        <div class="form-control col-span-2">
          <label class="label"><span class="label-text font-semibold">Descriere</span></label>
          <textarea v-model="form.description" class="textarea textarea-bordered h-24"></textarea>
        </div>

        <div class="modal-action col-span-2 flex justify-end gap-3 mt-4 pt-4 border-t">
          <button type="button" class="btn btn-ghost" @click="$emit('close')">Anulează</button>
          <button type="submit" class="btn btn-primary text-white px-8">
            {{ isEditMode ? 'Salvează' : 'Creează' }}
          </button>
        </div>
      </form>
    </div>
  </dialog>
</template>

<style scoped>
.no-spinner::-webkit-outer-spin-button,
.no-spinner::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>