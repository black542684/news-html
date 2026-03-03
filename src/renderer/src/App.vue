<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Iphone from '@/components/Iphone.vue'

interface NewsItem {
  title: string
  source: string
  date: string
  content: string
  url: string
  html: string
}

interface NewsGroup {
  id: string
  name: string
  items: NewsItem[]
}

const input = ref('帮我查找2条最近2周有关于人工智能方面的新闻')
// 是否正在加载
const loading = ref(false)
// 新闻组列表
const newsGroups = ref<NewsGroup[]>([
  {
    id: '1',
    name: '第 1 次生成的新闻',
    items: [
      {
        title: 'OpenAI 发布 GPT-5 模型，性能提升显著',
        source: '科技日报',
        date: '2026-03-01',
        content:
          'OpenAI 今日正式发布了备受期待的 GPT-5 模型，新模型在推理能力、多模态理解和代码生成等方面都有显著提升...',
        url: 'https://example.com/news/1',
        html: '<h1>OpenAI 发布 GPT-5 模型，性能提升显著</h1><p class="meta">来源：科技日报 | 2026-03-01</p><p>OpenAI 今日正式发布了备受期待的 GPT-5 模型，新模型在推理能力、多模态理解和代码生成等方面都有显著提升。据官方介绍，GPT-5 在多项基准测试中刷新了记录，特别是在数学推理和科学知识方面表现突出。</p><p>新模型还支持更长的上下文窗口，最高可达 200 万 tokens，这将大大提升处理长文档和复杂任务的能力。此外，GPT-5 的响应速度也比前代提升了 40%，同时成本降低了 30%。</p>'
      },
      {
        title: '谷歌 DeepMind 宣布突破性蛋白质折叠预测',
        source: '科学前沿',
        date: '2026-02-28',
        content: '谷歌 DeepMind 团队在蛋白质结构预测领域取得重大突破，新算法准确率达到 98%...',
        url: 'https://example.com/news/2',
        html: '<h1>谷歌 DeepMind 宣布突破性蛋白质折叠预测</h1><p class="meta">来源：科学前沿 | 2026-02-28</p><p>谷歌 DeepMind 团队在蛋白质结构预测领域取得重大突破，新算法准确率达到 98%，远超现有方法。这一突破将为药物研发、疾病治疗等领域带来革命性变化。</p><p>研究团队表示，新算法不仅预测精度更高，计算效率也提升了 10 倍，使得大规模蛋白质结构预测成为可能。相关论文已发表在《自然》杂志上。</p>'
      },
      {
        title: '特斯拉发布全自动驾驶 FSD V12 版本',
        source: '汽车科技',
        date: '2026-02-27',
        content: '特斯拉正式发布全自动驾驶 FSD V12 版本，采用端到端神经网络架构...',
        url: 'https://example.com/news/3',
        html: '<h1>特斯拉发布全自动驾驶 FSD V12 版本</h1><p class="meta">来源：汽车科技 | 2026-02-27</p><p>特斯拉正式发布全自动驾驶 FSD V12 版本，采用全新的端到端神经网络架构，不再依赖人工编写的规则代码。新版本在城市道路和复杂路况下的表现大幅提升。</p><p>马斯克表示，FSD V12 是特斯拉自动驾驶技术的重大里程碑，预计将在今年年底前实现完全自动驾驶的商业化部署。目前已有超过 100 万车主参与了 FSD 测试计划。</p>'
      }
    ]
  }
])
// 是否显示详情窗口
const isDetailWindow = ref(false)
// 详情新闻项
const detailNews = ref<NewsItem | null>(null)

/**
 * 处理点击事件
 */
const handleClick = (): void => {
  console.log(input.value)
  loading.value = true
  window.electron.ipcRenderer.send('generate-news', input.value)
}
/**
 * 处理新闻点击事件
 * @param news 新闻项
 */
const handleNewsClick = (news: NewsItem): void => {
  window.electron.ipcRenderer.send('show-news-detail', JSON.parse(JSON.stringify(news)))
}

onMounted(() => {
  // 监听窗口类型消息
  window.electron.ipcRenderer.on('window-type', (_, type) => {
    if (type === 'detail') {
      isDetailWindow.value = true
    }
  })

  // 监听生成新闻消息
  window.electron.ipcRenderer.on('generate-news', (_, arg) => {
    console.log(_, arg)
    loading.value = false
    input.value = ''

    if (arg.success && arg.data && arg.data.length > 0) {
      const groupName = `第 ${newsGroups.value.length + 1} 次生成的新闻`
      newsGroups.value.push({
        id: Date.now().toString(),
        name: groupName,
        items: arg.data
      })
    }
  })

  // 监听加载新闻详情消息
  window.electron.ipcRenderer.on('load-news-detail', (_, news) => {
    // 只有详情窗口才显示详情内容
    if (isDetailWindow.value) {
      detailNews.value = news
    }
  })
})
</script>

<template>
  <div v-if="isDetailWindow && detailNews" class="news-detail">
    <Iphone>
      <div class="phone-content" v-html="detailNews.html"></div>
    </Iphone>
  </div>
  <el-container v-else class="container">
    <el-main>
      <el-input
        v-model="input"
        :disabled="loading"
        placeholder="请输入需要生成的新闻"
        :autosize="{ minRows: 16, maxRows: 24 }"
        type="textarea"
      ></el-input>
      <el-button
        class="generate-btn"
        :disabled="loading || input.length === 0"
        :loading="loading"
        type="primary"
        @click="handleClick"
      >
        生成新闻
      </el-button>
    </el-main>
    <el-aside v-if="!isDetailWindow" width="300px">
      <el-menu>
        <el-sub-menu v-for="group in newsGroups" :key="group.id" :index="group.id">
          <template #title>
            <el-icon><location /></el-icon>
            <span>{{ group.name }}</span>
          </template>
          <el-menu-item
            v-for="(news, newsIndex) in group.items"
            :key="newsIndex"
            :index="`${group.id}-${newsIndex}`"
            @click="handleNewsClick(news)"
          >
            <span class="news-title">{{ news.title }}</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
  </el-container>
</template>

<style scoped lang="scss">
.container {
  width: 100%;
  height: 100vh;
}

.generate-btn {
  margin-top: 20px;
}

.news-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 200px;
  display: inline-block;
}

.news-detail {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
}

.phone-content {
  padding: 20px;
  h1 {
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 10px 0;
  }
  p {
    font-size: 14px;
    line-height: 1.6;
    color: #333;
    margin: 10px 0;
  }
  .meta {
    color: #999;
    font-size: 12px;
    margin-bottom: 15px;
  }
}
</style>
