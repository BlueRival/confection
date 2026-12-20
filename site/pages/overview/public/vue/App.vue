<template>
  <div class="cf-cluster">
    <cf-button @click="save">Save</cf-button>
    <cf-button variant="secondary" @click="cancel">Cancel</cf-button>
  </div>
</template>

<script setup>
import { CfButton } from 'design-system/vue';

const save = () => console.log('Saved');
const cancel = () => console.log('Cancelled');
</script>
