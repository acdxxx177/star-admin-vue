<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          <slot name="title"></slot>
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          <slot name="description"></slot>
        </p>
      </div>

      <div class="mt-8 bg-white py-8 px-4 shadow-md rounded-lg sm:px-10">
        <slot></slot>
      </div>
    </div>
  </div>
</template>
