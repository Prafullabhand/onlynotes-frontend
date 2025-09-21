import React, { useContext, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { uploadNote } from '../services/api';

export default function AdminUpload() {
  const { user } = useContext(AuthContext);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  if (!user || user.role !== 'admin') return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='card'>Admin access only</div>
    </div>
  );

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Pick a PDF file');
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', title);
    setLoading(true);
    const res = await uploadNote(fd);
    setLoading(false);

    if (res.note) {
      alert('Uploaded ✅');
      window.location.href = '/';
    } else {
      alert(res.message || 'Upload failed');
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center p-6'>
      <div className='w-full max-w-2xl'>
        <div className='card'>
          <h2 className='text-2xl font-semibold'>Upload Note</h2>
          <p className='text-sm text-slate-500'>Only admin can upload notes (PDF).</p>
          <form onSubmit={submit} className='mt-4 flex flex-col gap-3'>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder='Title (optional)'
              className='border rounded px-3 py-2'
            />
            <input
              type='file'
              accept='application/pdf'
              onChange={e => setFile(e.target.files[0])}
            />
            <div className='flex items-center gap-3'>
              <button className='button bg-primary text-white' disabled={loading}>
                {loading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
