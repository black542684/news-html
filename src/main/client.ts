import OpenAI from 'openai'
import { API_KEY, BASE_URL, MODEL_ID } from './config'
import { SYSTEM_PROMPT, USER_PROMPT_TEMPLATE } from './prompt'

const openai = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL
})

/**
 * 生成新闻
 * @param input 新闻标题
 * @returns 新闻内容
 */
async function generateNews(input: string): Promise<any> {
  const response = await openai.responses.create({
    model: MODEL_ID,
    input: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: USER_PROMPT_TEMPLATE(input) }
    ],
    // 联网搜索
    tools: [{ type: 'web_search' }],
    // 设置返回格式为JSON
    text: {
      format: {
        type: 'json_schema',
        name: 'news_array',
        schema: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              source: { type: 'string' },
              date: { type: 'string' },
              content: { type: 'string' },
              url: { type: 'string' },
              html: { type: 'string' }
            },
            required: ['title', 'source', 'date', 'content', 'url', 'html'],
            additionalProperties: false
          }
        },
        strict: true
      }
    },
    // 禁用深度思考
    thinking: {
      type: 'disabled'
    }
  } as any)
  return response
}

export default generateNews
