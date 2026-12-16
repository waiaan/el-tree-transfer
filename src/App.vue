<template>
  <div id="app">
    <el-tree-transfer v-model="value" :data="data"></el-tree-transfer>
  </div>
</template>

<script>
import ElTreeTransfer from './components/el-tree-transfer'
export default {
  name: 'App',
  components: {
    ElTreeTransfer
  },
  data() {
    return {
      value: [
        {
          id: 1,
          label: '一级 1',
          children: [
            {
              id: 4,
              label: '二级 1-1',
              pid: 1,
              children: [
                {
                  id: 9,
                  pid: 4,
                  label: '三级 1-1-1'
                }
              ]
            }
          ]
        }
      ],
      data: [
        {
          id: 1,
          label: '一级 1',
          children: [
            {
              id: 4,
              label: '二级 1-1',
              pid: 1,
              children: [
                {
                  id: 9,
                  pid: 4,
                  label: '三级 1-1-1'
                },
                {
                  id: 10,
                  pid: 4,
                  label: '三级 1-1-2'
                }
              ]
            }
          ]
        },
        {
          id: 2,
          label: '一级 2',
          children: [
            {
              id: 5,
              pid: 2,
              label: '二级 2-1'
            },
            {
              id: 6,
              pid: 2,
              label: '二级 2-2'
            }
          ]
        },
        {
          id: 3,
          label: '一级 3',
          children: [
            {
              id: 7,
              pid: 3,
              label: '二级 3-1'
            },
            {
              id: 8,
              pid: 3,
              label: '二级 3-2'
            }
          ]
        }
      ]
    }
  },
  watch: {
    value: {
      handler(val) {
        console.log('v-model', val)
      },
      immediate: true
    }
  }
}
</script>

<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
  height: 200px;
}
</style>
