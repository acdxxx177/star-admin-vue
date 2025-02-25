import { createApp, h, ref } from 'vue'
import PermissionForm from './PermissionForm.vue'
import type { PermissionGroupByResourceType } from '@/app/settings/permission/types'

type DialogFormType = {
  title: string
  description: string
  permissionsList: PermissionGroupByResourceType[]
  permission: string[]
  onSubmit: (data: string[]) => Promise<void>
}

export function usePermissionForm(prpos: DialogFormType) {
  const openModel = ref(true)

  const permissionForm = () =>
    h(PermissionForm, {
      title: prpos.title,
      description: prpos.description,
      permissionsList: prpos.permissionsList,
      permissionId: prpos.permission,
      open: openModel.value,
      'onUpdate:open': (open: boolean) => {
        openModel.value = open
        if (!open) {
          umount()
        }
      },
      onSubmit: async (
        data: string[],
        resolve: (isSucceed: boolean) => void,
        reject: (reject: unknown) => void,
      ) => {
        try {
          await prpos.onSubmit(data)
          resolve(true)
        } catch (error) {
          reject(error)
        }
      },
    })

  const app = createApp(permissionForm)
  const div = document.createElement('div')
  div.id = 'permissions-form'
  app.mount(div)
  document.body.appendChild(div)

  function umount() {
    openModel.value = false
    setTimeout(() => {
      app.unmount()
      document.body.removeChild(div)
    }, 1000)
  }
}
