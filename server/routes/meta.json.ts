import { defineEventHandler } from 'h3'

/**
 * 插件元信息接口
 * GET /meta.json
 */
export default defineEventHandler((event) => {
  // 前端配置界面地址（需要替换为实际部署地址）
  const frontendUrl =
     'https://moondust.cn'

  return {
    schemaVersion: 1,
    version: '1.0.0',
    type: 'data_connector',
    extraData: {
      disabledPeriodicSync: false,
      // 注意：必须是 https，不能是 http
      dataSourceConfigUiUri: frontendUrl,
      initHeight: 300, // 最小 226，最大 606
      initWidth: 520 // 最小 420，最大 840
    },
    protocol: {
      type: 'http',
      httpProtocol: {
        uris: [
          {
            type: 'tableMeta',
            uri: '/api/table_meta'
          },
          {
            type: 'records',
            uri: '/api/records'
          }
        ]
      }
    }
  }
})

