import React from 'react'

const Meeting = ({
    params,
  }: {
    params: { id: string }
  }) => {
  return (
    <div>
      Meeting room with id : # {params.id}
    </div>
  )
}

export default Meeting
