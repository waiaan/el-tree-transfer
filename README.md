# el-tree-transfer

### A tree-transfer based on element-ui for vue2.

![](https://raw.githubusercontent.com/waiaan/ElTreeTransfer/master/2.png)
![](https://raw.githubusercontent.com/waiaan/ElTreeTransfer/master/1.png)

## usage

```js
<template>
  <div id="app">
    <el-tree-transfer
      :to-data="value"
      :from-data="data"
      :tree-config="treeConfig"
      :left-tree-config="lefTreeConfig"
      :right-tree-config="rightTreeConfig"
      @move="onMove"
    ></el-tree-transfer>
  </div>
</template>

import ElTreeTransfer from 'el-tree-transfer'

export default {
  components: {
    ElTreeTransfer
  },
  data() {
    return {
      treeConfig: {
        // required and unique, tree node id.
        nodeKey: 'id',
        // required, tree node's parent node id.
        parentIdKey: 'pid',
        // other props same as element-ui tree props, see https://element.eleme.cn/#/en-US/component/tree
        ...
      },
      //left tree props,same as element-ui tree props, see https://element.eleme.cn/#/en-US/component/tree, will merge with treeConfig
      leftTreeConfig: {},
      //right tree props,same as element-ui tree props, see https://element.eleme.cn/#/en-US/component/tree, will merge with treeConfig
      rightTreeConfig: {},
      data: [
        {
          id: 1,
          label: 'Level one 1',
          children: [
            {
              id: 12,
              pid: 1,
              label: 'Level two 1-1',
              children: [
                {
                  id: 121,
                  pid: 12,
                  label: 'Level three 1-1-1'
                }
              ]
            }
          ]
        },
        {
          id: 2,
          label: 'Level one 2',
          children: [
            {
              id: 21,
              pid: 2,
              label: 'Level two 2-1',
              children: [
                {
                  id: 212,
                  pid: 21,
                  label: 'Level three 2-1-1'
                }
              ]
            },
            {
              id: 22,
              pid: 2,
              label: 'Level two 2-2',
              children: [
                {
                  id: 221,
                  pid: 22,
                  label: 'Level three 2-2-1'
                }
              ]
            }
          ]
        },
        {
          id: 3,
          label: 'Level one 3',
          children: [
            {
              id: 31,
              pid: 3,
              label: 'Level two 3-1',
              children: [
                {
                  id: 311,
                  pid: 31,
                  label: 'Level three 3-1-1'
                }
              ]
            },
            {
              id: 32,
              pid: 3,
              label: 'Level two 3-2',
              children: [
                {
                  id: 321,
                  pid: 32,
                  label: 'Level three 3-2-1'
                }
              ]
            }
          ]
        }
      ]
    }
  },
  methods: {
    onMove(data) {
      console.log(data)
    }
  }
}
```
