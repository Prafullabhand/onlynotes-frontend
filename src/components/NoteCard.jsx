import React from 'react'
import { fileUrl } from '../services/api'
import { ExternalLink } from 'lucide-react'

export default function NoteCard({ note }) {
  return (
    <div className='card'>
      <div className='flex justify-between items-start'>
        <div>
          <h3 className='text-lg font-semibold'>{note.title}</h3>
          <p className='text-sm text-slate-600 mt-1'>{note.description}</p>
        </div>
        <div className='text-sm text-slate-400'>
          {new Date(note.createdAt).toLocaleDateString()}
        </div>
      </div>
      <div className='mt-4 flex items-center gap-3'>
        <a
          href={fileUrl(note.file)}   // ✅ use "file"
          target='_blank'
          rel='noreferrer'
          className='button border'
        >
          Open <ExternalLink size={14} />
        </a>
        <a
          href={fileUrl(note.file)}   // ✅ use "file"
          download
          className='button border'
        >
          Download
        </a>
      </div>
    </div>
  )
}
