export interface NewsItem {
  title: string
  source: string
  date: string
  content: string
  url: string
  html: string
}

export interface ParsedNewsResponse {
  success: boolean
  data: NewsItem[]
  error?: string
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

/**
 * 解析新闻响应
 * @param response 新闻响应
 * @returns 解析后的新闻数据
 */
export function parseNewsResponse(response: any): ParsedNewsResponse {
  try {
    if (!response) {
      return {
        success: false,
        data: [],
        error: '响应为空'
      }
    }

    const outputText = response.output_text || response.output?.[0]?.text

    if (!outputText) {
      return {
        success: false,
        data: [],
        error: '响应中没有找到输出内容'
      }
    }

    let parsedData: any

    try {
      parsedData = JSON.parse(outputText)
    } catch (parseError) {
      return {
        success: false,
        data: [],
        error: `JSON解析失败: ${parseError instanceof Error ? parseError.message : String(parseError)}`
      }
    }

    if (!Array.isArray(parsedData)) {
      return {
        success: false,
        data: [],
        error: '返回的数据不是数组格式'
      }
    }

    const newsItems: NewsItem[] = []

    for (let i = 0; i < parsedData.length; i++) {
      const item = parsedData[i]

      if (!item || typeof item !== 'object') {
        continue
      }

      const newsItem: NewsItem = {
        title: item.title || '',
        source: item.source || '',
        date: item.date || '',
        content: item.content || '',
        url: item.url || '',
        html: item.html || ''
      }

      newsItems.push(newsItem)
    }

    if (newsItems.length === 0) {
      return {
        success: false,
        data: [],
        error: '没有找到有效的新闻数据'
      }
    }

    const usage = response.usage
      ? {
          promptTokens: response.usage.prompt_tokens || 0,
          completionTokens: response.usage.completion_tokens || 0,
          totalTokens: response.usage.total_tokens || 0
        }
      : undefined

    return {
      success: true,
      data: newsItems,
      usage
    }
  } catch (error) {
    return {
      success: false,
      data: [],
      error: error instanceof Error ? error.message : String(error)
    }
  }
}

/**
 * 从新闻项中提取HTML内容
 * @param newsItems 新闻项数组
 * @returns 合并后的HTML内容
 */
export function extractHtmlFromNews(newsItems: NewsItem[]): string {
  return newsItems.map(item => item.html).join('\n')
}
