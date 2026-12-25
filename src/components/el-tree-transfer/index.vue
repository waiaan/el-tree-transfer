<template>
  <div class="flex el-tree-transfer-container">
    <div class="content-container left flex flex-column">
      <div class="search-container">
        <el-input
          v-model="leftSearchWord"
          suffix-icon="el-icon-search"
          @input="onLeftInput"
        ></el-input>
      </div>
      <div class="tree-container">
        <el-tree
          v-bind="_leftTreeConfig"
          ref="leftTree"
          :data="leftData"
          show-checkbox
          :filter-node-method="onLeftFilterNode"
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
          v-model="rightSearchWord"
          suffix-icon="el-icon-search"
          @input="onRightInput"
        ></el-input>
      </div>
      <div class="tree-container">
        <el-tree
          v-bind="_rightTreeConfig"
          ref="rightTree"
          :data="rightData"
          show-checkbox
          :filter-node-method="onRightFilterNode"
        ></el-tree>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import Vue from 'vue'
import _ from 'lodash'
import type { Tree } from 'element-ui'
import { TreeNode } from 'element-ui/types/tree'
import { TransferData } from '../../../types/index'

const { merge } = _

const DEFAULT_CONFIG = {
  nodeKey: 'id',
  parentIdKey: 'pid',
  props: { label: 'label', children: 'children' }
}

type BaseTreeConfig = typeof DEFAULT_CONFIG

interface TreeConfig extends BaseTreeConfig, Record<string, unknown> {}

type TreeSide = 'left' | 'right'

function transferNode({
  node,
  toTree,
  fromTree,
  nodeKey,
  parentIdKey,
  childrenKey
}: {
  node: TransferData
  toTree: Tree
  fromTree: Tree
  nodeKey: string
  parentIdKey: string
  childrenKey: string
}): void {
  if (toTree.getNode(node[nodeKey])) return
  const newNode = { ...node, [childrenKey]: [] }
  const pid = newNode[parentIdKey]
  if (!pid) {
    toTree.append(newNode, null)
    return
  }
  let toParentNode = toTree.getNode(pid)?.data
  const fromParentNode = fromTree.getNode(pid)?.data
  if (toParentNode) {
    toTree.append(newNode, toParentNode)
  } else if (fromParentNode) {
    transferNode({
      node: fromParentNode as unknown as TransferData,
      toTree,
      fromTree,
      nodeKey,
      parentIdKey,
      childrenKey
    })
    toParentNode = toTree.getNode(pid)
    toTree.append(newNode, toParentNode)
  }
}

export default Vue.extend({
  name: 'ElTreeTransfer',
  props: {
    treeConfig: {
      type: Object,
      default: () => {
        return DEFAULT_CONFIG
      }
    },
    leftTreeConfig: {
      type: Object,
      default: () => ({})
    },
    rightTreeConfig: {
      type: Object,
      default: () => ({})
    },
    toData: {
      type: Array,
      default: () => []
    },
    fromData: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      leftSearchWord: '',
      rightSearchWord: '',
      leftData: [],
      rightData: []
    }
  },
  computed: {
    _treeConfig(): TreeConfig {
      return merge({}, DEFAULT_CONFIG, this.treeConfig)
    },
    _leftTreeConfig(): TreeConfig {
      const { _treeConfig, leftTreeConfig } = this
      return merge({}, _treeConfig, leftTreeConfig)
    },
    _rightTreeConfig(): TreeConfig {
      const { _treeConfig, rightTreeConfig } = this
      return merge({}, _treeConfig, { defaultExpandAll: true }, rightTreeConfig)
    },
    nodeKey(): string {
      return this._treeConfig.nodeKey
    },
    parentIdKey(): string {
      return this._treeConfig.parentIdKey
    },
    labelKey(): string {
      return this._treeConfig.props.label
    },
    childrenKey(): string {
      return this._treeConfig.props.children
    }
  },
  watch: {
    toData: {
      handler(val) {
        this.rightData = val
      },
      immediate: true
    },
    fromData: {
      handler(val) {
        this.leftData = val
      },
      immediate: true
    }
  },
  methods: {
    onLeftInput(val: string) {
      this.onFilter(val, 'left')
    },
    onRightInput(val: string) {
      this.onFilter(val, 'right')
    },
    onLeftFilterNode(
      value: string,
      data: TransferData,
      node: TreeNode<string, Record<string, unknown>>
    ) {
      return this.filterNode('left', value, data, node)
    },
    onRightFilterNode(
      value: string,
      data: TransferData,
      node: TreeNode<string, Record<string, unknown>>
    ) {
      return this.filterNode('right', value, data, node)
    },
    getTreeRef(key: TreeSide): Tree {
      return this.$refs[key + 'Tree'] as Tree
    },
    getTreeData(key: TreeSide): Record<string, unknown>[] {
      return { left: this.leftData, right: this.rightData }[key]
    },
    getSearchWord(key: TreeSide) {
      return { left: this.leftSearchWord, right: this.rightSearchWord }[key]
    },
    filterNode(
      tree: TreeSide,
      value: string,
      data: TransferData,
      node?: TreeNode<string, Record<string, unknown>>
    ) {
      if (!value) return true
      const { filterNodeMethod } = {
        left: this._leftTreeConfig,
        right: this._rightTreeConfig
      }[tree]
      if (filterNodeMethod && typeof filterNodeMethod === 'function') {
        return filterNodeMethod(value, data, node)
      }
      const label = data[this.labelKey]
      return typeof label === 'string' && label.indexOf(value) !== -1
    },
    onFilter(val: string, tree: TreeSide): void {
      this.getTreeRef(tree)?.filter(val)
    },
    moveAll(from: TreeSide, to: TreeSide) {
      const { nodeKey, parentIdKey, childrenKey } = this
      const toTree = this.getTreeRef(to)
      const fromTree = this.getTreeRef(from)
      let fromData = this.getTreeData(from)
      for (let i = 0; i < fromData.length; i++) {
        const node = fromData[i] as unknown as TransferData
        const children = node[childrenKey]
        if (Array.isArray(children) && children.length > 0) {
          fromData = fromData.concat(children)
        }
        transferNode({
          node,
          nodeKey,
          parentIdKey,
          toTree,
          fromTree,
          childrenKey
        })
        fromTree.remove(node)
      }
      this.emit()
    },
    move(from: TreeSide, to: TreeSide) {
      const searchWord = this.getSearchWord(from)
      const fromTree = this.getTreeRef(from)
      let checkedNodes = fromTree.getCheckedNodes()
      checkedNodes = checkedNodes.filter(el =>
        this.filterNode(from, searchWord, el as unknown as TransferData)
      )
      const halfCheckedNodes = fromTree.getHalfCheckedNodes()
      if (checkedNodes.length === 0) {
        return
      }
      this.moveData(
        halfCheckedNodes.concat(checkedNodes) as unknown as TransferData[],
        from,
        to
      )
      checkedNodes.forEach(el => fromTree.remove(el))
      halfCheckedNodes.forEach(el => fromTree.setChecked(el, false, false))
      this.emit()
    },
    moveData(selectedData: TransferData[], from: TreeSide, to: TreeSide) {
      const { nodeKey, parentIdKey, childrenKey } = this
      const toTree = this.getTreeRef(to)
      const fromTree = this.getTreeRef(from)
      for (let i = 0; i < selectedData.length; i++) {
        const node = selectedData[i]
        transferNode({
          node,
          toTree,
          fromTree,
          nodeKey,
          parentIdKey,
          childrenKey
        })
      }
    },
    emit() {
      this.$emit('move', this.rightData)
    }
  }
})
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
