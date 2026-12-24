const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  css: { extract: false },
  configureWebpack: {
    ...(process.env.NODE_ENV === 'production' && {
      externals: {
        vue: 'vue',
        'element-ui': 'element-ui'
      }
    }),
    output: {
      libraryExport: 'default'
    }
  },
  devServer: {
    client: {
      overlay: false
    }
  }
})
