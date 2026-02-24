# _hashString(str)

## 功能描述
对字符串进行 **SHA-256** 哈希计算，返回 16 进制格式的 hash 值。

## 参数

属性 | 类型 | 默认值 | 必填 | 说明
---  | ---  | ---  | --- | ---
str | string |  | 是 | 需要计算 hash 的字符串

## 返回

类型 | 说明
---  | ---
Promise\<string> | 生成的 SHA-256 16 进制 hash 字符串

## 示例
```js
import hashString from '@angxuejian/lodash/hashString'

const hash = await hashString('hello world')
console.log(hash)
// e3b0c44298fc1c149afbf4c8996fb924...
