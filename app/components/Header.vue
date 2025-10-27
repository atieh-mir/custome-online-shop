<template>
  <div class="">
    <div class="bg-darkRed p-2 flex-center">
      با عضویت در کاستومی، اولین سفارش خود را ” رایگان” تحویل بگیرید
    </div>
    <div class="grid grid-cols-3 px-6 py-2 flex-row-reverse items-center">
      <div class="flex-item-center">
        <img src="../assets/images/logo.png" />
        <p>کاستومی</p>
      </div>

      <InputComponent :placeholder="'جستجو کالا ...'" />

      <div class="flex gap-2 justify-end">
        <p>سبد خرید</p>
        <p>ورود | ثبت نام</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>



<style scoped>
</style>