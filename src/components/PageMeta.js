import React from 'react'
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'

/**
 * A page's title and description, for the browser tab, search results and link
 * previews. Without it, a page uses the site-wide ones in the layout.
 */
const PageMeta = ({ title, description }) => (
  <Helmet title={title}>
    <meta name="description" content={description} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
  </Helmet>
)

PageMeta.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
}

export default PageMeta
