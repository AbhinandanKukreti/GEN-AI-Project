import { useRouteError } from 'react-router-dom'

function ErrorPage() {
  const error = useRouteError()
  console.error(error)

  return (
    <div className="error-page">
      <h1>Oops!</h1>
      <p>Something went wrong while loading this page.</p>
      <p>
        <i>{error?.statusText || error?.message || 'Page not found.'}</i>
      </p>
    </div>
  )
}

export default ErrorPage
