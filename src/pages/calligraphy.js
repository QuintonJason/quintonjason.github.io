import React from 'react'
import { Link } from 'gatsby'

import IgPostList from '../components/igPostList'

import PageMeta from '../components/PageMeta'

const IgPosts = props => {
  return (
    <main className="container archive-page">
      <PageMeta
        title="Calligraphy | Quinton Jason"
        description="A creative archive of calligraphy practice from Quinton Jason."
      />
      <div className="archive-intro">
        <p className="section-heading__eyebrow">Calligraphy</p>
        <h1>Letterforms, rhythm, and practice</h1>
        <p>
          A small creative archive from an older Instagram series. It stays here
          because craft in visual work and craft in interfaces are related.
        </p>
      </div>
      <IgPostList />
    </main>
  )
}

export default IgPosts
