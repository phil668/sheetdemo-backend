import { defineEventHandler, readBody } from 'h3'
import { successResponse, errorResponse, ErrorCode } from '../../utils/response'

/**
 * 表记录接口
 * POST /api/records
 */
export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    // const params = typeof body.params === 'string' ? JSON.parse(body.params) : body.params
    // const context = typeof body.context === 'string' ? JSON.parse(body.context) : body.context

    // // 解析配置信息
    // const datasourceConfig =
    //   typeof params.datasourceConfig === 'string'
    //     ? JSON.parse(params.datasourceConfig)
    //     : params.datasourceConfig

    // const { transactionID, pageToken, maxPageSize = 1000 } = params

    // TODO: 根据 datasourceConfig、pageToken 等参数从实际数据源获取数据
    // 这里返回示例数据
    const records = [
      {
        primaryID: '1',
        data: {
          fid_1: '001',
          fid_2: '示例项目1',
          fid_3: 100,
          fid_4: Date.now(), // Unix 时间戳（毫秒）
          fid_5: true
        }
      },
      {
        primaryID: '2',
        data: {
          fid_1: '002',
          fid_2: '示例项目2',
          fid_3: 200.5,
          fid_4: Date.now() - 86400000, // 昨天
          fid_5: false
        }
      },
      {
        primaryID: '3',
        data: {
          fid_1: '003',
          fid_2: '示例项目3',
          fid_3: 300,
          fid_4: Date.now() - 172800000, // 前天
          fid_5: true
        }
      }
    ]

    // 分页处理（示例：这里简单返回所有数据，实际应该根据 pageToken 进行分页）
    const hasMore = false // 是否还有下一页
    const nextPageToken = hasMore ? `page_${1}_${Date.now()}` : undefined

    // 限制返回记录数不超过 maxPageSize
    const limitedRecords = records.slice(0, 10000)

    return successResponse({
      nextPageToken,
      hasMore,
      records: limitedRecords
    })
  } catch (error: any) {
    console.log('error',error)
    return errorResponse(ErrorCode.SYSTEM_ERROR, {
      zh: `系统异常: ${error.message}`,
      en: `System error: ${error.message}`
    })
  }
})

