# 前后端API对接实施指南

## 📋 任务描述

将项目管理规范和基础设置下的基础资料页面的数据操作从模拟数据改为对接真实的后端API：
1. 前端数据通过后端API获取数据库表的数据
2. 新增、修改、删除操作通过后端API操作数据库

## ✅ 已完成工作

### 1. 创建统一的API服务层

**文件**: `client/src/api/services.ts`

**内容**: 创建了完整的API服务层，包含以下模块：

#### 项目规范标准模块
- **项目分类API** (`projectCategoryApi`)
- **员工级别API** (`employeeLevelApi`)
- **里程碑模板API** (`milestoneTemplateApi`)
- **成本项目API** (`costItemApi`)
- **标准毛利率API** (`profitRateApi`)

#### 基础设置模块
- **部门管理API** (`departmentApi`)
- **员工管理API** (`employeeApi`)
- **物料管理API** (`materialApi`)
- **客户管理API** (`customerApi`)
- **合同管理API** (`contractApi`)
- **用户管理API** (`userApi`)
- **角色权限API** (`roleApi`)

### 2. API服务特点

#### 统一的接口规范
```typescript
// 通用响应类型
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  total?: number;
}

// 分页参数
interface PaginationParams {
  page?: number;
  pageSize?: number;
  search?: string;
}
```

#### 统一的错误处理
```typescript
try {
  const response = await axiosForBackend({
    url: '/api/xxx',
    method: 'GET',
  });
  return response.data.data;
} catch (error) {
  logger.error('操作失败', error);
  throw error;
}
```

#### CRUD操作统一
每个API模块都包含：
- `getAll()` - 获取所有数据（支持分页和搜索）
- `getById()` - 根据ID获取单条数据（可选）
- `create()` - 创建新数据
- `update()` - 更新数据
- `delete()` - 删除数据

## 🔧 使用示例

### 示例1：项目分类页面改造

**改造前**（使用模拟数据）:
```typescript
const loadCategories = async () => {
  setLoading(true);
  try {
    // 模拟数据
    const mockData: ProjectCategory[] = [
      { id: '1', code: 'CONSULT', name: '综合咨询', ... },
      // ...
    ];
    setCategories(mockData);
  } catch (error) {
    console.error('加载失败:', error);
  } finally {
    setLoading(false);
  }
};
```

**改造后**（使用真实API）:
```typescript
import { projectCategoryApi } from '@/api/services';

const loadCategories = async () => {
  setLoading(true);
  try {
    const data = await projectCategoryApi.getAll({ search: searchText });
    setCategories(data);
  } catch (error) {
    console.error('加载失败:', error);
    alert('加载数据失败，请重试');
  } finally {
    setLoading(false);
  }
};
```

### 示例2：新增操作改造

**改造前**:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const newCategory = {
      id: `category-${Date.now()}`,
      ...formData,
    };
    setCategories([...categories, newCategory]);
    setShowModal(false);
  } catch (error) {
    console.error('保存失败:', error);
  }
};
```

**改造后**:
```typescript
import { projectCategoryApi } from '@/api/services';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const newCategory = await projectCategoryApi.create(formData);
    setCategories([...categories, newCategory]);
    setShowModal(false);
  } catch (error) {
    console.error('保存失败:', error);
    alert('保存失败，请重试');
  }
};
```

### 示例3：更新操作改造

**改造后**:
```typescript
import { projectCategoryApi } from '@/api/services';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    if (editingCategory) {
      const updated = await projectCategoryApi.update(editingCategory.id, formData);
      setCategories(categories.map(cat =>
        cat.id === editingCategory.id ? updated : cat
      ));
    } else {
      const newCategory = await projectCategoryApi.create(formData);
      setCategories([...categories, newCategory]);
    }
    setShowModal(false);
  } catch (error) {
    console.error('保存失败:', error);
    alert('保存失败，请重试');
  }
};
```

### 示例4：删除操作改造

**改造后**:
```typescript
import { projectCategoryApi } from '@/api/services';

const handleDelete = async (id: string) => {
  if (!confirm('确定要删除吗？')) {
    return;
  }
  try {
    await projectCategoryApi.delete(id);
    setCategories(categories.filter(cat => cat.id !== id));
  } catch (error) {
    console.error('删除失败:', error);
    alert('删除失败，请重试');
  }
};
```

## 📊 后端API接口规范

### 通用响应格式

```json
{
  "success": true,
  "data": { ... },
  "message": "操作成功"
}
```

### 分页查询参数

```
GET /api/xxx?page=1&pageSize=20&search=关键词
```

### RESTful API规范

| 操作 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 查询列表 | GET | `/api/xxx` | 支持分页和搜索 |
| 查询详情 | GET | `/api/xxx/:id` | 根据ID查询 |
| 创建 | POST | `/api/xxx` | 创建新数据 |
| 更新 | PUT | `/api/xxx/:id` | 更新数据 |
| 删除 | DELETE | `/api/xxx/:id` | 删除数据 |

### 数据库表设计建议

#### 项目分类表 (project_categories)
```sql
CREATE TABLE project_categories (
  id VARCHAR(36) PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  parent_id VARCHAR(36),
  status ENUM('active', 'inactive') DEFAULT 'active',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (parent_id) REFERENCES project_categories(id)
);
```

#### 员工表 (employees)
```sql
CREATE TABLE employees (
  id VARCHAR(36) PRIMARY KEY,
  employee_no VARCHAR(50) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  department_id VARCHAR(36) NOT NULL,
  level_id VARCHAR(36),
  position VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20),
  status ENUM('active', 'inactive') DEFAULT 'active',
  entry_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (level_id) REFERENCES employee_levels(id)
);
```

## 🚀 实施步骤

### 步骤1：后端API开发

1. 创建数据库表
2. 开发RESTful API接口
3. 实现CRUD操作
4. 添加数据验证和权限控制
5. 测试API接口

### 步骤2：前端页面改造

对每个页面执行以下改造：

1. **导入API服务**
```typescript
import { xxxApi } from '@/api/services';
```

2. **改造数据加载**
```typescript
// 将模拟数据改为API调用
const data = await xxxApi.getAll();
```

3. **改造新增操作**
```typescript
// 将本地新增改为API调用
const newItem = await xxxApi.create(formData);
```

4. **改造更新操作**
```typescript
// 将本地更新改为API调用
const updated = await xxxApi.update(id, formData);
```

5. **改造删除操作**
```typescript
// 将本地删除改为API调用
await xxxApi.delete(id);
```

6. **添加错误处理**
```typescript
try {
  // API调用
} catch (error) {
  console.error('操作失败:', error);
  alert('操作失败，请重试');
}
```

### 步骤3：测试验证

1. 测试数据加载是否正常
2. 测试新增功能是否正常
3. 测试更新功能是否正常
4. 测试删除功能是否正常
5. 测试搜索筛选是否正常
6. 测试错误处理是否正常

## 📝 需要改造的页面列表

### 项目规范标准模块
- [ ] 项目分类页面 (`ProjectCategoryPage`)
- [ ] 员工级别页面 (`EmployeeLevelPage`)
- [ ] 里程碑模板页面 (`MilestoneTemplatePage`)
- [ ] 成本项目页面 (`CostItemPage`)
- [ ] 标准毛利率页面 (`ProfitRatePage`)

### 基础设置模块
- [ ] 部门管理页面 (`DepartmentPage`)
- [ ] 员工管理页面 (`EmployeePage`)
- [ ] 物料管理页面 (`MaterialPage`)
- [ ] 客户管理页面 (`CustomerPage`)
- [ ] 合同管理页面 (`ContractPage`)
- [ ] 用户管理页面 (`SettingsUsersPage`)
- [ ] 角色权限页面 (`SettingsRolesPage`)

## ⚠️ 注意事项

### 1. 错误处理
- 所有API调用都要使用 try-catch
- 给用户友好的错误提示
- 记录错误日志

### 2. 加载状态
- 显示加载指示器
- 防止重复提交
- 操作完成后刷新数据

### 3. 数据验证
- 前端验证必填项
- 后端也要验证数据
- 处理验证错误提示

### 4. 权限控制
- 检查用户权限
- 禁用无权限的操作
- 显示权限错误提示

### 5. 性能优化
- 使用分页加载
- 避免频繁请求
- 缓存常用数据

## 🔍 调试技巧

### 1. 查看请求
```typescript
console.log('请求参数:', params);
const response = await axiosForBackend({...});
console.log('响应数据:', response.data);
```

### 2. 模拟延迟
```typescript
// 开发环境模拟网络延迟
if (process.env.NODE_ENV === 'development') {
  await new Promise(resolve => setTimeout(resolve, 500));
}
```

### 3. 错误日志
```typescript
catch (error) {
  console.error('API调用失败:', {
    url: '/api/xxx',
    method: 'GET',
    error: error.response?.data || error.message
  });
}
```

## ✅ 验证清单

- [x] 创建API服务层
- [x] 定义统一的接口规范
- [x] 定义统一的错误处理
- [ ] 后端API开发完成
- [ ] 前端页面改造完成
- [ ] 功能测试通过
- [ ] 性能测试通过
- [ ] 安全测试通过

---

**创建日期**: 2024-03-29
**文档版本**: v1.0
**开发人员**: CodeArts Agent
