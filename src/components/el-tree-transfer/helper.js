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
