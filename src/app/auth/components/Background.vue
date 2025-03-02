<template>
  <div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div class="mt-8 py-8 px-4 border ring-offset-background rounded-lg bg-blend-lighten sm:px-10">
        <div>
          <h2 class="text-center text-3xl font-extrabold">
            <slot name="title"></slot>
          </h2>
          <p class="mt-2 text-center text-sm text-muted-foreground">
            <slot name="description"></slot>
          </p>
        </div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>
