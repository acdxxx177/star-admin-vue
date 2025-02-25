<template>
  <Sheet v-model:open="open">
    <SheetContent>
      <SheetHeader>
        <SheetTitle>{{ title }}</SheetTitle>
        <SheetDescription>{{ description }}</SheetDescription>
      </SheetHeader>
      <form @submit="onSubmit" id="permission-form">
        <template v-for="permission in permissionsList" :key="permission.resource">
          <Separator class="my-4 text-2xl" :label="permission.resource" />
          <FormField name="items" v-for="action in permission.children" :key="action.id" type="checkbox"
            :value="action.id" :unchecked-value="false" v-slot="{ value, handleChange }">
            <FormItem>
              <FormControl>
                <Checkbox :checked="value?.includes(action.id)" @update:checked="handleChange" class="ml-2" />
              </FormControl>
              <FormLabel>{{ action.action }}</FormLabel>
            </FormItem>
          </FormField>
        </template>
      </form>
      <SheetFooter>
        <SheetClose as-child>
          <Button type="submit" form="permission-form" :disabled="saveButtonDisabled">
            <Loader2 v-if="saveButtonDisabled" />
            {{ saveButtonName }}
          </Button>
        </SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose
} from '@/core/shared/components/ui/sheet'
import { Checkbox } from '@/core/shared/components/ui/checkbox'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/core/shared/components/ui/form'
import { Loader2 } from 'lucide-vue-next'
import { Button } from '@/core/shared/components/ui/button'
import { Separator } from '@/core/shared/components/ui/separator'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { z } from 'zod'
import type { PermissionGroupByResourceType } from '@/app/settings/permission/types'

const props = defineProps<{
  title: string
  description: string
  permissionsList: PermissionGroupByResourceType[]
  permissionId: string[]
}>()
const open = defineModel<boolean>('open', { default: false, required: true })
const emit = defineEmits<{
  (e: 'submit', value: string[], resolve: (isSucceed: boolean) => void, reject: (reject: unknown) => void): void
}>()

const saveButtonDisabled = ref(false)
const saveButtonName = ref('保存')

const formSchema = toTypedSchema(z.object({
  items: z.array(z.string())
}))

const { handleSubmit } = useForm({
  validationSchema: formSchema,
  initialValues: {
    items: props.permissionId,
  },
})

const onSubmit = handleSubmit(async values => {
  try {
    await new Promise((resolve, reject) => {
      emit('submit', values.items, resolve, reject)
      saveButtonDisabled.value = true
      saveButtonName.value = '保存中...'
    })
  } catch (err) {
    console.error(err)
  } finally {
    saveButtonDisabled.value = false
    saveButtonName.value = '保存'
    open.value = false
  }
})
</script>
