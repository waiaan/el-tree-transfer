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
          :filter-node-method="
            (value, data, node) => filterNode('left', value, data, node)
          "
          :default-expanded-keys="defaultExpandedKeys"
          @node-expand="onLeftNodeExpand"
          @node-collapse="onLeftNodeCollapse"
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
        <el-button
          type="primary"
          icon="el-icon-arrow-right"
          @click="move('left', 'right')"
        ></el-button>
      </div>
      <div class="btn-item">
        <el-button
          type="primary"
          icon="el-icon-arrow-left"
          @click="move('right', 'left')"
        ></el-button>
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
          :filter-node-method="
            (value, data, node) => filterNode('right', value, data, node)
          "
        ></el-tree>
      </div>
    </div>
  </div>
</template>
<script>
import { merge, transfer, treeToArray } from './helper'

const DEFAULT_CONFIG = {
  nodeKey: 'id',
  pidKey: 'pid',
  props: { label: 'label', children: 'children' }
}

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
      rightData: [],
      defaultExpandedKeys: []
    }
  },
  computed: {
    _treeConfig() {
      return merge({}, DEFAULT_CONFIG, this.treeConfig)
    },
    _leftTreeConfig() {
      const { _treeConfig, leftTreeConfig } = this
      return merge({}, _treeConfig, leftTreeConfig)
    },
    _rightTreeConfig() {
      const { _treeConfig, rightTreeConfig } = this
      return merge({}, _treeConfig, { defaultExpandAll: true }, rightTreeConfig)
    },
    nodeKey() {
      return this._treeConfig.nodeKey
    },
    pidKey() {
      return this._treeConfig.pidKey
    },
    labelKey() {
      return this._treeConfig.props.label
    },
    childrenKey() {
      return this._treeConfig.props.children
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
    onLeftNodeCollapse(data) {
      const key = data[this.nodeKey]
      const index = this.defaultExpandedKeys.findIndex(key)
      this.defaultExpandedKeys.splice(index)
    },
    onLeftNodeExpand(data) {
      const key = data[this.nodeKey]
      this.defaultExpandedKeys.push(key)
    },
    getTreeRef(key) {
      return this.$refs[key + 'Tree']
    },
    getTreeData(key) {
      return this[key + 'Data']
    },
    filterNode(tree, value, data, node) {
      if (!value) return true
      const { filterNodeMethod } = this['_' + tree + 'TreeConfig']
      if (filterNodeMethod && typeof filterNodeMethod === 'function') {
        return filterNodeMethod(value, data, node)
      }
      return data[this.labelKey].indexOf(value) !== -1
    },
    onFilter(val, tree) {
      this.getTreeRef(tree).filter(val)
    },
    moveAll(from, to) {
      const fromTreeDataArray = treeToArray({
        data: this.getTreeData(from),
        childrenKey: this.childrenKey
      })
      this[to + 'Data'] = this.moveData(fromTreeDataArray, this.getTreeData(to))
      fromTreeDataArray.forEach(el => this.getTreeRef(from).remove(el))
    },
    move(from, to) {
      const fromTree = this.getTreeRef(from)
      const checkedNodes = fromTree.getCheckedNodes()
      const halfCheckedNodes = fromTree.getHalfCheckedNodes()
      if (checkedNodes.length === 0) {
        return
      }
      this[to + 'Data'] = this.moveData(
        halfCheckedNodes.concat(checkedNodes),
        this.getTreeData(to)
      )
      checkedNodes.forEach(el => fromTree.remove(el))
      halfCheckedNodes.forEach(el => fromTree.setChecked(el, false))
      this.updateValue()
    },
    moveData(fromData, toData) {
      return transfer({
        fromData,
        toData,
        idKey: this.nodeKey,
        pidKey: this.pidKey,
        childrenKey: this.childrenKey
      })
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
