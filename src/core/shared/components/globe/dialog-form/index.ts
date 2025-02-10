import type { Dependency, Config } from '@/core/shared/components/ui/auto-form/interface';
import type { ZodObjectOrWrapped } from '@/core/shared/components/ui/auto-form/utils';
import type { FormContext, GenericObject } from 'vee-validate';
import type { z } from 'zod';
import { createApp, h, ref } from 'vue';
import DialogForm from './DialogForm.vue';

type DialogForm<T extends ZodObjectOrWrapped> = {
  title: string;
  description: string;
  schema: T;
  filed?: Config<z.infer<T>>;
  dependencies?: Dependency<z.infer<T>>[];
  form?: FormContext<GenericObject>;
  onSubmit: (data: z.TypeOf<T>) => void;
};
export function useDialogForm<T extends ZodObjectOrWrapped>(prpos: DialogForm<T>) {
  const openModel = ref(true);
  const dialogForm = () =>
    h(DialogForm<T>, {
      title: prpos.title,
      description: prpos.description,
      schema: prpos.schema,
      filed: prpos.filed,
      dependencies: prpos.dependencies,
      form: prpos.form,
      open: openModel.value,
      'onUpdate:open': (open: boolean) => {
        openModel.value = open;
        if (!open) {
          umount();
        }
      },
      onSubmit: async (
        data: z.TypeOf<T>,
        resolve: (isSucceed: boolean) => void,
        reject: (reject: unknown) => void,
      ) => {
        try {
          await prpos.onSubmit(data);
          resolve(true);
        } catch (error) {
          reject(error);
        }
      },
    });

  const app = createApp(dialogForm);
  const div = document.createElement('div');
  div.id = 'dialog-form';
  app.mount(div);
  document.body.appendChild(div);

  function umount() {
    openModel.value = false;
    setTimeout(() => {
      app.unmount();
      document.body.removeChild(div);
    }, 1000);
  }
}
