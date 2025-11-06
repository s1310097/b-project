import React, { useState } from 'react';
import { updateProfile } from '../../api';

export default function ProfileUpdateButton() {
  const [name, setName] = useState('ひかる更新');
  const [bio, setBio] = useState('テスト用プロフィール');

  const handleUpdate = async () => {
    try {
      const res = await updateProfile(2, { name, bio }); // 2 はユーザーID
      console.log('更新成功', res.data);
      alert('プロフィール更新成功！');
    } catch (e: any) {
      console.error(e.response?.data || e);
      alert('プロフィール更新失敗');
    }
  };

  return (
    <div>
      <button onClick={handleUpdate}>プロフィール更新</button>
    </div>
  );
}
