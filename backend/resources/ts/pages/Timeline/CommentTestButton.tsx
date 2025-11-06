import React from 'react';
import api from '../../api';

export default function CommentTestButton({ tourId }: { tourId: number }) {
  const handlePostComment = async () => {
    try {
      const res = await api.post(`/tours/${tourId}/comments`, { content: 'テストコメント' });
      console.log('コメント投稿成功', res.data);
      alert('コメント投稿成功');
    } catch (e: any) {
      console.error(e.response?.data || e);
      alert('コメント投稿失敗');
    }
  };

  return <button onClick={handlePostComment}>コメント投稿</button>;
}
