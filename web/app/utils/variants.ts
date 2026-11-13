const attributeLabels: Record<string, string> = {
  size: 'المقاس',
  color: 'اللون',
  volume: 'الحجم',
  storage: 'السعة',
}

export function variantAttributeLabel(key: string): string {
  return attributeLabels[key] ?? key
}
