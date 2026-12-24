const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  configureWebpack: {
    ...(process.env.NODE_ENV === 'production' && {
      externals: {
        vue: 'vue',
        'element-ui': 'element-ui'
      }
    })
  },
  devServer: {
    client: {
      overlay: false
    }
  }
})
