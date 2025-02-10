<template>
  <Dialog v-model:open="open" class="space-y-8">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{{ title }}</DialogTitle>
        <DialogDescription>{{ description }}</DialogDescription>
      </DialogHeader>
      <AutoForm id="auto-from" :schema="schema" :field-config="filed" :dependencies="dependencies" @submit="onSubmit">
      </AutoForm>
      <DialogFooter>
        <Button type="submit" form="auto-from" :disabled="saveButtonDisabled">
          <Loader2 v-if="saveButtonDisabled" />
          {{ saveButtonName }}
        </Button>
        <Button type="button" variant="secondary" @Click="closeModel">取消</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts" generic="K extends ZodObjectOrWrapped">
import { ref } from 'vue'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/core/shared/components/ui/dialog'
import { Button } from '@/core/shared/components/ui/button'
import { AutoForm } from '@/core/shared/components/ui/auto-form'
import { Loader2 } from 'lucide-vue-next'
import type { Dependency, Config } from '@/core/shared/components/ui/auto-form/interface';
import type { ZodObjectOrWrapped } from '@/core/shared/components/ui/auto-form/utils';
import type { FormContext, GenericObject } from 'vee-validate'
import type { z } from 'zod';

defineProps<{ title: string, description: string, filed?: Config<z.infer<K>>, dependencies?: Dependency<z.infer<K>>[], schema: K, form?: FormContext<GenericObject> }>()
const open = defineModel<boolean>("open", { required: true })

const emit = defineEmits<{
  (e: 'submit', value: z.TypeOf<K>, resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void): void
}>()
const saveButtonDisabled = ref(false)
const saveButtonName = ref('保存')

const closeModel = () => {
  open.value = false
}


async function onSubmit(value: z.TypeOf<K>) {
  try {
    await new Promise((resolve, reject) => {
      emit('submit', value, resolve, reject)
      saveButtonDisabled.value = true
      saveButtonName.value = '保存中...'
    })
  } catch (error) {
    console.log(error)
  } finally {
    saveButtonDisabled.value = false
    saveButtonName.value = '保存'
    closeModel()
  }
}
</script>
