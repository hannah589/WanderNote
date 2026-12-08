import React from 'react'

function PageHeader({title, subtitle}) {
  return (
    <section className="hero-section">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </section>
  )
}

export default PageHeader
