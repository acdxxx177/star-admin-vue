<template>
  <div>
    <div class="mb-6 flex items-center justify-between">
      <h1 class="text-2xl font-semibold">安全设置</h1>
    </div>

    <!-- 临时占位内容 -->
    <div class="rounded-lg border bg-card p-6 text-card-foreground">
      <div class="space-y-6">
        <div class="space-y-2">
          <h2 class="text-lg font-medium">账户安全</h2>
          <p class="text-sm text-muted-foreground">管理您的账户安全设置</p>
        </div>

        <div class="space-y-4">
          <div class="flex items-center justify-between rounded-lg border p-4">
            <div class="space-y-0.5">
              <div class="text-sm font-medium">修改密码</div>
              <div class="text-sm text-muted-foreground">
                定期更改密码可以提高账户安全性
              </div>
            </div>
            <Button variant="outline">修改</Button>
          </div>

          <div class="flex items-center justify-between rounded-lg border p-4">
            <div class="space-y-0.5">
              <div class="text-sm font-medium">两步验证</div>
              <div class="text-sm text-muted-foreground">
                启用两步验证提供额外的安全保护
              </div>
            </div>
            <Button variant="outline">设置</Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from '@/core/shared/components/ui/button'
</script>
