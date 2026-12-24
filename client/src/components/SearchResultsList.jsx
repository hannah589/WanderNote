import React from 'react'

function SearchResultsList({results}) {
  return (
    <div className='resultsContainer'>
      {
        SearchResultsList.map((result, id)=>{
          return <div key={id}>
            {result.name}
          </div>
        })
      }
    </div>
  )
}

export default SearchResultsList
