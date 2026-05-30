/**
 * Cerriel — SKU Registry
 * Используется для управления артикулами и наличием товаров.
 * Формат: { sku, id, name, category, available }
 */
const CERRIEL_SKUS = [
  { sku: "CRL-DR-001", id: "adeam-fashion-collections-for-women-moda-operand", name: "Editorial Silk Ensemble",       category: "dresses",   available: true  },
  { sku: "CRL-BT-002", id: "high-waist-korean-trousers-with-wide-baggy-fit",   name: "High-Waist Wide Trousers",      category: "bottoms",   available: true  },
  { sku: "CRL-TP-003", id: "new-york-top",                                      name: "New York Structured Top",       category: "tops",      available: true  },
  { sku: "CRL-AC-004", id: "stiletto-din-piele-lacuita-massy-claret-red-pent", name: "Massy Claret Red Stiletto",     category: "accessory", available: false },
  { sku: "CRL-DR-005", id: "без-названия-82",                                   name: "Editorial Dress No. 82",        category: "dresses",   available: true  },
  { sku: "CRL-DR-006", id: "без-названия-83",                                   name: "Editorial Dress No. 83",        category: "dresses",   available: true  },
  { sku: "CRL-DR-007", id: "без-названия-84",                                   name: "Editorial Dress No. 84",        category: "dresses",   available: false },
  { sku: "CRL-DR-008", id: "без-названия-85",                                   name: "Editorial Dress No. 85",        category: "dresses",   available: true  },
  { sku: "CRL-DR-009", id: "без-названия-86",                                   name: "Editorial Dress No. 86",        category: "dresses",   available: true  },
];

/** Получить артикул по id товара */
function getSku(productId) {
  return CERRIEL_SKUS.find((s) => s.id === productId) || null;
}

/** Проверить наличие по id товара */
function isAvailable(productId) {
  const entry = getSku(productId);
  return entry ? entry.available : false;
}
