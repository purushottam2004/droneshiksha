import { ButtonLink, PageHero } from '../components/ui'

export function NotFoundPage() {
  return (
    <>
      <PageHero
        title="Page not found"
        description="The page you requested is not available. Use the navigation or return home."
        actions={<ButtonLink to="/">Back to home</ButtonLink>}
      />
    </>
  )
}
