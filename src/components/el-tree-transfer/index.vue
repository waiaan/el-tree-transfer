<template>
  <div class="flex el-tree-transfer-container">
    <div class="content-container left flex flex-column">
      <div class="search-container">
        <el-input
          v-model="leftSearchValue"
          suffix-icon="el-icon-search"
          @input="val => onFilter(val, 'left')"
        ></el-input>
      </div>
      <div class="tree-container">
        <el-tree
          v-bind="_leftTreeConfig"
          ref="leftTree"
          :data="leftData"
          show-checkbox
        ></el-tree>
      </div>
    </div>
    <div class="content-container middle flex flex-column justify-center">
      <div class="btn-item">
        <el-button
          type="primary"
          icon="el-icon-d-arrow-right"
          @click="moveAll('left', 'right')"
        ></el-button>
      </div>
      <div class="btn-item">
        <el-button type="primary" icon="el-icon-arrow-right"></el-button>
      </div>
      <div class="btn-item">
        <el-button type="primary" icon="el-icon-arrow-left"></el-button>
      </div>
      <div class="btn-item">
        <el-button
          type="primary"
          icon="el-icon-d-arrow-left"
          @click="moveAll('right', 'left')"
        ></el-button>
      </div>
    </div>
    <div class="content-container right flex flex-column">
      <div class="search-container">
        <el-input
          v-model="rightSearchValue"
          suffix-icon="el-icon-search"
          @input="val => onFilter(val, 'right')"
        ></el-input>
      </div>
      <div class="tree-container">
        <el-tree
          v-bind="_rightTreeConfig"
          ref="rightTree"
          :data="rightData"
          show-checkbox
        ></el-tree>
      </div>
    </div>
  </div>
</template>
<script>
import { merge } from './helper'

export default {
  name: 'ElTreeTransfer',
  props: {
    treeConfig: {
      type: Object,
      default: () => {}
    },
    leftTreeConfig: {
      type: Object,
      default: () => {}
    },
    rightTreeConfig: {
      type: Object,
      default: () => {}
    },
    value: {
      type: Array,
      default: () => []
    },
    data: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      leftSearchValue: '',
      rightSearchValue: '',
      leftData: [],
      rightData: []
    }
  },
  computed: {
    _treeConfig() {
      return merge({}, { nodeKey: 'id', pidKey: 'pid' }, this.treeConfig)
    },
    _leftTreeConfig() {
      const { _treeConfig, leftTreeConfig } = this
      return merge({}, _treeConfig, leftTreeConfig)
    },
    _rightTreeConfig() {
      const { _treeConfig, rightTreeConfig } = this
      return merge({}, _treeConfig, { defaultExpandAll: true }, rightTreeConfig)
    },
    leftTreeRef() {
      return this.$refs.leftTree
    },
    rightTreeRef() {
      return this.$refs.rightTree
    },
    nodeKey() {
      return this._treeConfig?.nodeKey
    },
    pidKey() {
      return this._treeConfig?.pidKey
    }
  },
  watch: {
    value: {
      handler(val) {
        this.rightData = val
      },
      immediate: true
    },
    data: {
      handler(val) {
        this.leftData = val
      },
      immediate: true
    }
  },
  methods: {
    onSearch() {},
    moveAll(from, to) {
      this[to + 'Data'] = this[from + 'Data'].slice(0)
      this[from + 'Data'] = []
      this.updateValue()
    },
    updateValue() {
      this.$emit('input', this.rightData)
    }
  }
}
</script>
<style lang="scss" scoped>
.flex {
  display: flex;
}
.justify-center {
  justify-content: center;
}
.align-center {
  align-items: center;
}
.flex-column {
  flex-direction: column;
}
.btn-item + .btn-item {
  margin-top: 5px;
}
.el-tree-transfer-container {
  height: 100%;
}
.tree-container {
  overflow: auto;
  margin-top: 5px;
}
.content-container.middle {
  margin: 0 20px;
}
.content-container {
  &.left,
  &.right {
    flex: 1;
  }
}
</style>
