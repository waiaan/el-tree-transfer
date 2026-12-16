export function typeOf(target) {
  return Object.prototype.toString.call(target)
}
export function isArray(target) {
  return typeOf(target) === '[object Array]'
}
export function isObject(target) {
  return typeOf(target) === '[object Object]'
}
export function merge(...args) {
  const _merge = (target, source) => {
    for (const key in source) {
      const value = source[key]
      if (!(key in target)) {
        target[key] = {}
      }
      if (isObject(value)) {
        _merge(target[key], value)
      } else {
        target[key] = value
      }
    }
  }
  let newObj = args[0]
  for (let i = 1; i < args.length; i++) {
    _merge(newObj, args[i])
  }
  return newObj
}

export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

export function treeToArray({ data, childrenKey }) {
  let tree = deepClone(data)
  const arr = []
  for (let i = 0; i < tree.length; i++) {
    const el = tree[i]
    arr.push(el)
    if (el[childrenKey]?.length > 0) {
      tree = tree.concat(el[childrenKey])
      delete el[childrenKey]
    }
  }
  return arr
}

export function arrayToTree({ data, idKey, pidKey, childrenKey }) {
  const map = {}
  for (let i = 0; i < data.length; i++) {
    const el = data[i]
    const id = el[idKey]
    const pid = el[pidKey]
    if (pid) {
      if (!(pid in map)) {
        map[pid] = { [childrenKey]: [] }
      }
      map[pid][childrenKey].push(el)
    }
    if (id in map) {
      el[childrenKey] = map[id][childrenKey]
    } else {
      el[childrenKey] = []
    }
    map[id] = el
  }
  return Object.keys(map).reduce((pre, el) => {
    if (!map[el][pidKey]) {
      pre.push(map[el])
    }
    return pre
  }, [])
}

export function transfer({ fromData, toData, idKey, pidKey, childrenKey }) {
  const fdata = deepClone(fromData).map(el => {
    delete el[childrenKey]
    return el
  })
  const tdata = treeToArray({ data: deepClone(toData), childrenKey })
  const map = {}
  const data = fdata.concat(tdata).filter(el => {
    const id = el[idKey]
    if (map[id]) {
      return false
    }
    map[id] = true
    return true
  })
  return arrayToTree({ data, idKey, pidKey, childrenKey })
}
