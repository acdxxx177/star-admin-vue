# API 文档

## API路由前缀

所有API路由都以 `/api` 为前缀。

## 认证

除白名单路由外，所有API请求都需要携带有效的JWT令牌。白名单路由如下：

- `/api/auth/login`
- `/api/auth/register`
- `/api/auth/activate`

JWT令牌应放在请求头 `Authorization` 中，格式为 `Bearer <token>`。

## API列表

### 1. 用户登录

#### 请求

- **请求路径**: `/api/auth/login`
- **请求方法**: `POST`
- **请求参数**:
  - `username` (string, 必填): 用户名，必须是英文、数字、下划线、中划线、点，长度4~20。
  - `password` (string, 必填): 密码，必须包含大小写字母、数字、特殊字符，长度8~30。

#### 返回

- **成功响应**:

  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "登录成功",
      "data": {
        "token": "JWT令牌",
        "refreshToken": "刷新Token",
        "user": {
          "id": "用户ID",
          "name": "用户名",
          "avatar": "用户头像",
          "email": "用户邮箱",
          "phone": "用户电话",
          "roles": ["角色1", "角色2"],
          "permissions": ["权限1", "权限2"],
          "department": "部门名称"
        }
      }
    }
    ```

- **失败响应**:
  - **状态码**: 401
  - **返回参数**:
    ```json
    {
      "success": false,
      "code": 401,
      "message": "用户名或密码错误",
      "data": {}
    }
    ```

### 2. 用户注册

#### 请求

- **请求路径**: `/api/auth/register`
- **请求方法**: `POST`
- **请求参数**:
  - `username` (string, 必填): 用户名，必须是英文、数字、下划线、中划线、点，长度4~20。
  - `password` (string, 必填): 密码，必须包含大小写字母、数字、特殊字符，长度8~30。
  - `email` (string, 必填): 用户邮箱，必须是有效的邮箱格式。
  - `phone` (string, 必填): 用户手机号，必须是有效的手机号格式。
  - `name` (string, 必填): 用户姓名。
  - `avatar` (string, 可选): 用户头像URL。

#### 返回

- **成功响应**:

  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "注册成功",
      "data": {
        "user": {
          "id": "用户ID",
          "name": "用户名",
          "avatar": "用户头像",
          "email": "用户邮箱",
          "phone": "用户电话",
          "roles": ["角色1", "角色2"],
          "permissions": ["权限1", "权限2"],
          "department": "部门名称"
        }
      }
    }
    ```

- **失败响应**:
  - **状态码**: 400
  - **返回参数**:
    ```json
    {
      "success": false,
      "code": 400,
      "message": "用户名已存在",
      "data": {}
    }
    ```

### 3. 激活用户

#### 请求

- **请求路径**: `/api/auth/activate`
- **请求方法**: `GET`
- **请求参数**:
  - `userid` (string, 必填): 用户ID。
  - `code` (string, 必填): 激活码。

#### 返回

- **成功响应**:

  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "激活成功",
      "data": {
        "user": {
          "id": "用户ID",
          "name": "用户名",
          "avatar": "用户头像",
          "email": "用户邮箱",
          "phone": "用户电话",
          "roles": ["角色1", "角色2"],
          "permissions": ["权限1", "权限2"],
          "department": "部门名称"
        }
      }
    }
    ```

- **失败响应**:
  - **状态码**: 400
  - **返回参数**:
    ```json
    {
      "success": false,
      "code": 400,
      "message": "激活码错误",
      "data": {}
    }
    ```

### 4. 获取用户列表

#### 请求

- **请求路径**: `/api/user`
- **请求方法**: `GET`
- **请求参数**:
  - `page` (number, 可选): 当前页码，默认为1。
  - `pageSize` (number, 可选): 每页显示的用户数量，默认为10。
  - `keyword` (string, 可选): 搜索关键字，可以是邮箱、手机号或用户名。

#### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取用户列表成功",
      "data": {
        "total": "用户总数",
        "page": "当前页码",
        "pageSize": "每页显示的用户数量",
        "list": [
          {
            "id": "用户ID",
            "email": "用户邮箱",
            "phone": "用户电话",
            "department": {
              "name": "部门名称"
            }
          }
        ]
      }
    }
    ```

### 5. 获取用户详情

#### 请求

- **请求路径**: `/api/user/:id`
- **请求方法**: `GET`
- **请求参数**:
  - `id` (string, 必填): 用户ID。

#### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取用户详情成功",
      "data": {
        "id": "用户ID",
        "email": "用户邮箱",
        "phone": "用户电话",
        "name": "用户姓名",
        "avatar": "用户头像",
        "department": {
          "id": "部门ID",
          "name": "部门名称"
        }
      }
    }
    ```

### 6. 更新用户信息

#### 请求

- **请求路径**: `/api/user/:id`
- **请求方法**: `PUT`
- **请求参数**:
  - `id` (string, 必填): 用户ID。
  - `email` (string, 必填): 用户邮箱，必须是有效的邮箱格式。
  - `phone` (string, 必填): 用户手机号，必须是有效的手机号格式。
  - `name` (string, 必填): 用户姓名。
  - `avatar` (string, 可选): 用户头像URL。

#### 返回

- **成功响应**:

  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "更新用户信息成功",
      "data": {
        "id": "用户ID",
        "email": "用户邮箱",
        "phone": "用户电话",
        "name": "用户姓名",
        "avatar": "用户头像"
      }
    }
    ```

- **失败响应**:
  - **状态码**: 400
  - **返回参数**:
    ```json
    {
      "success": false,
      "code": 400,
      "message": "邮箱已被其他用户使用",
      "data": {}
    }
    ```

### 7. 获取审计日志

#### 请求

- **请求路径**: `/api/audit-log`
- **请求方法**: `GET`
- **请求参数**:
  - `page` (number, 可选): 当前页码，默认为1。
  - `pageSize` (number, 可选): 每页显示的日志数量，默认为10。
  - `startDate` (string, 可选): 日志开始日期，格式为YYYY-MM-DD。
  - `endDate` (string, 可选): 日志结束日期，格式为YYYY-MM-DD。
  - `status` (string, 可选): 日志状态。
  - `action` (string, 可选): 日志操作类型。
  - `userId` (string, 可选): 用户ID。

#### 返回

- **成功响应**:

  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取审计日志成功",
      "data": {
        "total": "日志总数",
        "page": "当前页码",
        "pageSize": "每页显示的日志数量",
        "data": [
          {
            "id": "日志ID",
            "action": "操作类型",
            "status": "日志状态",
            "createdAt": "创建时间"
          }
        ]
      }
    }
    ```

- **失败响应**:
  - **状态码**: 400
  - **返回参数**:
    ```json
    {
      "success": false,
      "code": 400,
      "message": "请求参数错误",
      "data": {}
    }
    ```

#### 示例

##### 请求示例

```http
GET /api/audit-log?page=1&pageSize=10&startDate=2023-01-01&endDate=2023-01-31&status=success&action=login&userId=123
```

##### 成功响应示例

```json
{
  "success": true,
  "code": 0,
  "message": "获取审计日志成功",
  "data": {
    "total": 100,
    "page": 1,
    "pageSize": 10,
    "data": [
      {
        "id": "1",
        "action": "login",
        "status": "success",
        "createdAt": "2023-01-01T12:00:00Z"
      },
      {
        "id": "2",
        "action": "logout",
        "status": "success",
        "createdAt": "2023-01-01T12:05:00Z"
      }
    ]
  }
}
```

##### 失败响应示例

```json
{
  "success": false,
  "code": 400,
  "message": "请求参数错误",
  "data": {}
}
```

### 8. 角色管理

#### 8.1 获取角色列表

##### 请求

- **请求路径**: `/api/roles`
- **请求方法**: `GET`
- **请求参数**: 无

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取角色列表成功",
      "data": [
        {
          "id": "角色ID",
          "name": "角色名称",
          "description": "角色描述",
          "permissions": ["权限ID1", "权限ID2"],
          "createdAt": "创建时间",
          "updatedAt": "更新时间"
        }
      ]
    }
    ```

#### 8.2 获取角色详情

##### 请求

- **请求路径**: `/api/roles/:id`
- **请求方法**: `GET`
- **请求参数**:
  - `id` (string, 必填): 角色ID

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取角色详情成功",
      "data": {
        "id": "角色ID",
        "name": "角色名称",
        "description": "角色描述",
        "permissions": ["权限ID1", "权限ID2"],
        "createdAt": "创建时间",
        "updatedAt": "更新时间"
      }
    }
    ```

#### 8.3 创建角色

##### 请求

- **请求路径**: `/api/roles`
- **请求方法**: `POST`
- **请求参数**:
  - `name` (string, 必填): 角色名称，长度2~50字符
  - `description` (string, 可选): 角色描述，最多200字符

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "创建角色成功",
      "data": {
        "id": "角色ID",
        "name": "角色名称",
        "description": "角色描述",
        "permissions": ["权限ID1", "权限ID2"],
        "createdAt": "创建时间",
        "updatedAt": "更新时间"
      }
    }
    ```

#### 8.4 更新角色

##### 请求

- **请求路径**: `/api/roles/:id`
- **请求方法**: `PUT`
- **请求参数**:
  - `id` (string, 必填): 角色ID
  - `name` (string, 可选): 角色名称，长度2~50字符
  - `description` (string, 可选): 角色描述，最多200字符

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "更新角色成功",
      "data": {
        "id": "角色ID",
        "name": "角色名称",
        "description": "角色描述",
        "permissions": ["权限ID1", "权限ID2"],
        "createdAt": "创建时间",
        "updatedAt": "更新时间"
      }
    }
    ```

#### 8.5 删除角色

##### 请求

- **请求路径**: `/api/roles/:id`
- **请求方法**: `DELETE`
- **请求参数**:
  - `id` (string, 必填): 角色ID

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "删除角色成功",
      "data": {
        "success": true
      }
    }
    ```

#### 8.6 获取角色权限列表

##### 请求

- **请求路径**: `/api/roles/:id/permissions`
- **请求方法**: `GET`
- **请求参数**:
  - `id` (string, 必填): 角色ID

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取角色权限成功",
      "data": {
        "list": [
          {
            "id": "权限ID",
            "resource": "资源类型",
            "action": "操作类型",
            "description": "权限描述"
          }
        ]
      }
    }
    ```

#### 8.7 分配权限给角色

##### 请求

- **请求路径**: `/api/roles/:id/permissions`
- **请求方法**: `POST`
- **请求参数**:
  - `id` (string, 必填): 角色ID
  - `permissionIds` (string[], 必填): 权限ID列表

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "分配权限成功",
      "data": {
        "id": "角色ID",
        "name": "角色名称",
        "description": "角色描述",
        "permissions": ["权限ID1", "权限ID2"],
        "updatedAt": "更新时间"
      }
    }
    ```

#### 8.8 从角色移除权限

##### 请求

- **请求路径**: `/api/roles/:id/permissions/remove`
- **请求方法**: `POST`
- **请求参数**:
  - `id` (string, 必填): 角色ID
  - `permissionIds` (string[], 必填): 权限ID列表

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "移除权限成功",
      "data": {
        "id": "角色ID",
        "name": "角色名称",
        "description": "角色描述",
        "permissions": ["权限ID1", "权限ID2"],
        "updatedAt": "更新时间"
      }
    }
    ```

### 9. 权限管理

#### 9.1 获取权限列表

##### 请求

- **请求路径**: `/api/permissions`
- **请求方法**: `GET`
- **请求参数**: 无

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取权限列表成功",
      "data": {
        "list": [
          {
            "id": "权限ID",
            "resource": "资源类型",
            "action": "操作类型",
            "description": "权限描述",
            "createdAt": "创建时间",
            "updatedAt": "更新时间"
          }
        ]
      }
    }
    ```

#### 9.2 获取权限详情

##### 请求

- **请求路径**: `/api/permissions/:id`
- **请求方法**: `GET`
- **请求参数**:
  - `id` (string, 必填): 权限ID，UUID格式

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取权限详情成功",
      "data": {
        "id": "权限ID",
        "resource": "资源类型",
        "action": "操作类型",
        "description": "权限描述",
        "createdAt": "创建时间",
        "updatedAt": "更新时间"
      }
    }
    ```

#### 9.3 创建权限

##### 请求

- **请求路径**: `/api/permissions`
- **请求方法**: `POST`
- **请求参数**:
  - `resource` (string, 必填): 资源类型，长度2~50字符
  - `action` (string, 必填): 操作类型，长度2~50字符
  - `description` (string, 可选): 权限描述，最多200字符

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "创建权限成功",
      "data": {
        "id": "权限ID",
        "resource": "资源类型",
        "action": "操作类型",
        "description": "权限描述",
        "createdAt": "创建时间",
        "updatedAt": "更新时间"
      }
    }
    ```

#### 9.4 更新权限

##### 请求

- **请求路径**: `/api/permissions/:id`
- **请求方法**: `PUT`
- **请求参数**:
  - `id` (string, 必填): 权限ID，UUID格式
  - `resource` (string, 可选): 资源类型，长度2~50字符
  - `action` (string, 可选): 操作类型，长度2~50字符
  - `description` (string, 可选): 权限描述，最多200字符

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "更新权限成功",
      "data": {
        "id": "权限ID",
        "resource": "资源类型",
        "action": "操作类型",
        "description": "权限描述",
        "createdAt": "创建时间",
        "updatedAt": "更新时间"
      }
    }
    ```

#### 9.5 删除权限

##### 请求

- **请求路径**: `/api/permissions/:id`
- **请求方法**: `DELETE`
- **请求参数**:
  - `id` (string, 必填): 权限ID，UUID格式

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "删除权限成功",
      "data": {
        "success": true
      }
    }
    ```

#### 9.6 获取用户权限列表

##### 请求

- **请求路径**: `/api/permissions/users/:id/permissions`
- **请求方法**: `GET`
- **请求参数**:
  - `id` (string, 必填): 用户ID，UUID格式

##### 返回

- **成功响应**:
  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "获取用户权限成功",
      "data": {
        "list": [
          {
            "id": "权限ID",
            "resource": "资源类型",
            "action": "操作类型",
            "description": "权限描述"
          }
        ]
      }
    }
    ```

#### 9.7 检查用户权限

##### 请求

- **请求路径**: `/api/permissions/users/:id/permissions/check`
- **请求方法**: `POST`
- **请求参数**:
  - `id` (string, 必填): 用户ID，UUID格式
  - `resource` (string, 必填): 资源类型
  - `action` (string, 必填): 操作类型

##### 返回

- **成功响应**:

  - **状态码**: 200
  - **返回参数**:
    ```json
    {
      "success": true,
      "code": 0,
      "message": "检查权限成功",
      "data": {
        "hasPermission": true
      }
    }
    ```
