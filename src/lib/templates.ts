import type { DocumentType } from './db'

export interface Template {
  type: DocumentType
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  icon: string
  defaultContent: string
}

export const templates: Template[] = [
  {
    type: 'fatwa',
    name: 'Fatwa',
    nameAr: 'فتوى',
    description: 'Islamic legal opinion with question, answer, and references',
    descriptionAr: 'رأي قانوني إسلامي مع السؤال والجواب والمراجع',
    icon: 'scale',
    defaultContent: `# السؤال

<!-- اكتب السؤال هنا -->

---

# الجواب

<!-- اكتب الجواب هنا -->

---

# المراجع

<!-- اكتب المراجع هنا -->

---

**ملاحظات إضافية:**

`
  },
  {
    type: 'article',
    name: 'Article',
    nameAr: 'مقالة',
    description: 'Academic or general article with sections and conclusion',
    descriptionAr: 'مقالة أكاديمية أو عامة مع أقسام وخاتمة',
    icon: 'article',
    defaultContent: `# العنوان

<!-- العنوان الرئيسي للمقالة -->

---

## ملخص

<!-- ملخص مختصر للمقالة -->

---

## المقدمة

<!-- مقدمة الموضوع -->

---

## القسم الأول

### العنوان الفرعي

<!-- المحتوى -->

---

## القسم الثاني

### العنوان الفرعي

<!-- المحتوى -->

---

## الخاتمة

<!-- خلاصة وأفكار نهائية -->

---

## المصادر

<!-- قائمة المصادر -->
`
  },
  {
    type: 'blank',
    name: 'Blank Document',
    nameAr: 'مستند فارغ',
    description: 'Start with a clean slate',
    descriptionAr: 'ابدأ بورقة نظيفة',
    icon: 'document',
    defaultContent: ''
  }
]

export function getTemplate(type: DocumentType): Template | undefined {
  return templates.find(t => t.type === type)
}

export function getDefaultContent(type: DocumentType): string {
  const template = getTemplate(type)
  return template?.defaultContent || ''
}

export function getTemplateName(type: DocumentType, locale: 'en' | 'ar' = 'ar'): string {
  const template = getTemplate(type)
  if (!template) return ''
  return locale === 'ar' ? template.nameAr : template.name
}
