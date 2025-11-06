import React from 'react';
import { createTour } from '../../api';

export default function TourCreateButton() {
  const handleCreate = async () => {
    try {
      const res = await createTour({ title: 'テストツアー', description: '内容テスト' });
      console.log('ツアー作成成功', res.data);
      alert('ツアー作成成功');
    } catch (e: any) {
      console.error(e.response?.data || e);
      alert('ツアー作成失敗');
    }
  };

  return <button onClick={handleCreate}>ツアー作成</button>;
}
