function bucketSort(items, bucketSize = 5) {
  if (items.length === 0) return items

  let minValue = Math.min(...items)
  let maxValue = Math.max(...items)

  let bucketCount = Math.floor((maxValue - minValue) / bucketSize) + 1
  let buckets = Array.from({length: bucketCount}, () => [])

  items.forEach(num => {
    let index = Math.floor((num - minValue) / bucketSize) 
    buckets[index].push(num)
  });

  items.length = 0
  buckets.forEach(bucket => {
    bucket.sort((a, b) => a - b)
    items.push(...bucket)
  })

  return items;
}

module.exports = bucketSort;
