const ALLOWED_STATUSES = ['new', 'contacted', 'closed']
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/

/**
 * Parses and validates common list query parameters (page, limit, search, status, from, to).
 */
export function parseLeadListQuery(query = {}) {
  const rawPage = Number.parseInt(query.page, 10)
  const rawLimit = Number.parseInt(query.limit, 10)

  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1
  const limit =
    Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 100) : 10
  const offset = (page - 1) * limit

  const rawSearch = String(query.search ?? query.q ?? '').trim()
  const search = rawSearch.length >= 2 ? rawSearch : ''

  const rawStatus = String(query.status ?? '').trim().toLowerCase()
  const status = ALLOWED_STATUSES.includes(rawStatus) ? rawStatus : ''

  const from = DATE_REGEX.test(String(query.from ?? '')) ? String(query.from) : ''
  const to = DATE_REGEX.test(String(query.to ?? '')) ? String(query.to) : ''

  return { page, limit, offset, search, status, from, to }
}

/**
 * Builds parameterized WHERE clause and values for lead queries.
 */
export function buildLeadWhereClause({
  search,
  status,
  from,
  to,
  searchColumns = ['full_name', 'email', 'phone'],
  extraConditions = [],
  extraParams = [],
}) {
  const conditions = [...extraConditions]
  const params = [...extraParams]

  if (search) {
    const likePattern = `%${search}%`
    const searchGroup = searchColumns.map((col) => `${col} LIKE ?`).join(' OR ')
    conditions.push(`(${searchGroup})`)
    searchColumns.forEach(() => params.push(likePattern))
  }

  if (status) {
    conditions.push('status = ?')
    params.push(status)
  }

  if (from) {
    conditions.push('DATE(created_at) >= ?')
    params.push(from)
  }

  if (to) {
    conditions.push('DATE(created_at) <= ?')
    params.push(to)
  }

  const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''
  return { whereSql, params }
}
