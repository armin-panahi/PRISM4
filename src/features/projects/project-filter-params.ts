export function updateFilterParam(params: URLSearchParams, key: 'q' | 'member', value: string) {
  const nextParams = new URLSearchParams(params)
  if (value === '') nextParams.delete(key)
  else nextParams.set(key, value)
  return nextParams
}

export function updateTagParams(params: URLSearchParams, tag: string, checked: boolean) {
  const nextParams = new URLSearchParams(params)
  const normalizedTag = tag.trim().toLowerCase()
  const currentTags = params.getAll('tag')

  if (checked) {
    if (!currentTags.some((value) => value.trim().toLowerCase() === normalizedTag)) {
      nextParams.append('tag', tag)
    }
    return nextParams
  }

  nextParams.delete('tag')
  for (const value of currentTags) {
    if (value.trim().toLowerCase() !== normalizedTag) nextParams.append('tag', value)
  }
  return nextParams
}
