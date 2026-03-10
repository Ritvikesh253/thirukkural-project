function paginate(items, page, limit) {
  const pageNum = Math.max(1, parseInt(page, 10));
  const limitNum = Math.max(1, parseInt(limit, 10));
  const start = (pageNum - 1) * limitNum;
  const end = start + limitNum;
  const paged = items.slice(start, end);

  return {
    items: paged,
    pagination: {
      page: pageNum,
      total: items.length,
      limit: limitNum
    }
  };
}

function filterByLanguage(kurals, lang) {
  if (!lang || lang === 'all') return kurals;
  return kurals.filter(k => {
    if (lang === 'ta') {
      return Boolean(k.tamil?.line1 && k.tamil?.line2);
    }
    return Boolean(k.translations?.[lang]);
  });
}

function searchInText(text, keyword) {
  if (!text) return false;
  return String(text).toLowerCase().includes(String(keyword).toLowerCase());
}

function formatResponse(data, message, success, pagination) {
  const response = {
    success: Boolean(success),
    data,
    message
  };

  if (pagination) {
    response.pagination = pagination;
  }

  return response;
}

module.exports = {
  paginate,
  filterByLanguage,
  searchInText,
  formatResponse
};
