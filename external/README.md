# external/ · 外部资料库索引

本目录存放**外部资料库的索引**，不含任何文件本体。

## 为什么只做索引

- **避免版本分叉**：文件一旦镜像进来，上游更新后我们就是过期副本，且没人知道该信哪份。
- **避免署名与协议断裂**：对方多为 CC BY-NC-SA 4.0，复制文件会把来源、署名与协议要求
  一起带走；一旦漏标就是违约。
- **避免 SA 传染**：CC BY-NC-SA 的「相同方式共享」要求衍生作品使用同一协议。
  只做索引（链接 + 元数据）不构成衍生作品，本仓库的授权边界保持清晰。

## 文件说明

| 文件 | 内容 |
|---|---|
| `henu-kaguya.json` | Henu-Kaguya 组织下 47 个仓库的索引快照：课程中文名、仓库名、大小、star、最后推送时间、URL |

字段约定：

```jsonc
{
  "upstream": { "org", "license", "license_url", "license_file", "contact_qq", "contact_group", "hub", "last_checked" },
  "policy":   "仅收录索引与链接，不镜像任何文件本体……",
  "repos": [
    {
      "repo": "...",        // 上游仓库名
      "course": "...",      // 中文课程名（无法解析时为 null）
      "kind": "course",     // course = 课程资料仓；hub = 导航仓；other = 其他
      "size_kb": 0,         // 上游仓库大小（KB，GitHub 口径）
      "stars": 0,
      "pushed": "YYYY-MM-DD",
      "url": "https://github.com/..."
    }
  ]
}
```

`generated_note` 与 `last_checked` 标明这是**快照**而非实时数据；上游可能已变化。

## 使用方式

- 本站找不到的计算机 / 数学专业课，按 `course` 字段在 `repos` 里检索，跳到对应上游仓库。
- 引用上游内容时，必须按上游协议署名，并保留其协议链接。
- 上游若开始收费、下架或变更协议，应更新本索引并在 `ECOSYSTEM.md` 中同步说明。

## 维护

- 索引快照由维护者定期刷新；新增加友链见 [ECOSYSTEM.md](../ECOSYSTEM.md)。
