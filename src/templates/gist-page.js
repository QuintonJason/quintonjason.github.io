import React from 'react'
import { graphql } from 'gatsby'
import PageMeta from '../components/PageMeta'

export default ({ data }) => {
  const gist = data.gistsJson
  return (
    <main className="container gist_single">
      <PageMeta
        title={`${gist.description} | Quinton Jason`}
        description="A small archive of code snippets and front-end experiments by Quinton Jason."
      />
      <h1>{gist.description}</h1>
      <iframe
        src={`https://gist.github.com/${gist.username}/${gist.jsonId}.pibb`}
        title={gist.description}
        width="100%"
        height="600"
        loading="lazy"
      />
      <p>
        <a href={`https://gist.github.com/${gist.username}/${gist.jsonId}`}>
          View gist on GitHub
        </a>
      </p>
    </main>
  )
}

export const query = graphql`
  query GistQuery($slug: String!) {
    gistsJson(fields: { slug: { eq: $slug } }) {
      jsonId
      username
      description
    }
  }
`
