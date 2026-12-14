import HomePage, { homeMetadata } from '@/components/home/HomePage'
import { defaultLocale } from '@/lib/i18n'

// The bare domain is the Spanish home. /es/ only forwards here.
export const generateMetadata = () => homeMetadata(defaultLocale)

export default function Root() {
  return <HomePage locale={defaultLocale} />
}
