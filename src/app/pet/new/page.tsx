'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface Pet {
  id: number;
  name: string;
  breed: string;
  age: number;
  weight: number;
  gender: string;
  bio: string;
  habits: string[];
  avatar: string;
  photos: string[];
  vaccinations: boolean;
  vaccinationDate?: string;
  deworming: boolean;
  dewormingDate?: string;
  healthStatus: string;
  medicalHistory: string[];
  specialNeeds: string;
  foodPreference: string;
}

const NewPetPage = () => {
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    breed: '',
    age: '',
    weight: '',
    gender: '公',
    bio: '',
    habits: '',
    vaccinations: 'true',
    deworming: 'true',
    vaccinationDate: '',
    dewormingDate: '',
    healthStatus: '',
    medicalHistory: '',
    specialNeeds: '',
    foodPreference: ''
  });
  const [previewPhotos, setPreviewPhotos] = useState<string[]>([]);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 处理头像点击，触发文件选择
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  // 处理头像上传
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // 处理照片上传
  const handlePhotoUpload = () => {
    photoInputRef.current?.click();
  };

  // 处理照片文件变化
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPhotos: string[] = [...previewPhotos];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPhotos.push(reader.result as string);
          setPreviewPhotos(newPhotos);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // 移除照片
  const handleRemovePhoto = (index: number) => {
    const newPhotos = previewPhotos.filter((_, i) => i !== index);
    setPreviewPhotos(newPhotos);
  };

  // 处理输入框变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 处理保存按钮点击
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // 模拟API请求
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 验证表单
      if (!editForm.name || !editForm.breed || !editForm.age || !editForm.weight) {
        alert('请填写宠物的基本信息');
        return;
      }
      
      // 模拟创建新宠物
      const newPet: Pet = {
        id: Date.now(),
        name: editForm.name,
        breed: editForm.breed,
        age: parseInt(editForm.age),
        weight: parseFloat(editForm.weight),
        gender: editForm.gender,
        bio: editForm.bio,
        habits: editForm.habits.split('，').filter(habit => habit.trim() !== ''),
        avatar: previewImage || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20pet%20avatar%20placeholder&image_size=square',
        photos: previewPhotos,
        vaccinations: editForm.vaccinations === 'true',
        deworming: editForm.deworming === 'true',
        vaccinationDate: editForm.vaccinationDate,
        dewormingDate: editForm.dewormingDate,
        healthStatus: editForm.healthStatus,
        medicalHistory: editForm.medicalHistory.split('，').filter(item => item.trim() !== ''),
        specialNeeds: editForm.specialNeeds,
        foodPreference: editForm.foodPreference
      };
      
      // 模拟保存到本地存储
      const storedPets = localStorage.getItem('pets');
      const pets = storedPets ? JSON.parse(storedPets) : [];
      pets.push(newPet);
      localStorage.setItem('pets', JSON.stringify(pets));
      
      alert('宠物信息添加成功！');
      router.push('/me');
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 main-content">
      {/* 头部 */}
      <div className="flex justify-between items-center mb-10">
        <button 
          className="flex items-center text-foreground hover:text-primary"
          onClick={() => router.push('/me')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h1 className="text-2xl font-bold">添加宠物</h1>
        <button 
          className="retro-btn py-2 px-6 text-sm"
          onClick={() => router.push('/me')}
        >
          取消
        </button>
      </div>

      {/* 宠物头像 */}
      <div className="flex flex-col items-center mb-10">
        <div 
          className="w-36 h-36 rounded-full overflow-hidden mb-6 cursor-pointer hover:opacity-90 transition-opacity border-2 border-foreground/30"
          onClick={handleAvatarClick}
        >
          <Image 
            src={previewImage || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20pet%20avatar%20placeholder&image_size=square'} 
            alt="宠物头像" 
            width={144} 
            height={144} 
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <h2 className="text-2xl font-bold mb-3">{editForm.name || '新宠物'}</h2>
        <p className="text-sm text-foreground/80">{editForm.breed} - {editForm.age}岁</p>
        <p className="text-sm text-foreground/60 mt-2">点击更换头像</p>
        <input 
          type="file"
          ref={(el) => { fileInputRef.current = el; }}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>

      {/* 宠物照片 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">宠物照片</h3>
        <div className="grid grid-cols-3 gap-4 mb-6">
          {previewPhotos.map((photo, index) => (
            <div key={index} className="relative">
              <div className="aspect-video rounded-lg overflow-hidden border-2 border-foreground/20">
                <Image 
                  src={photo} 
                  alt={`宠物照片 ${index + 1}`} 
                  width={200} 
                  height={150} 
                  className="w-full h-full object-cover"
                />
              </div>
              <button 
                className="absolute top-2 right-2 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center border-2 border-foreground/30 hover:bg-red-500 hover:text-white transition-colors"
                onClick={() => handleRemovePhoto(index)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
          <div className="aspect-video rounded-lg border-2 border-dashed border-foreground/30 flex flex-col items-center justify-center cursor-pointer hover:bg-foreground/5 transition-colors relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-foreground/60 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="text-sm text-foreground/60">添加照片</span>
            <input 
                type="file" 
                ref={(el) => { photoInputRef.current = el; }} 
                onChange={handlePhotoChange} 
                accept="image/*" 
                multiple 
                className="hidden"
            />
            <button 
              type="button" 
              className="absolute inset-0 w-full h-full" 
              onClick={handlePhotoUpload}
            />
          </div>
        </div>
      </div>

      {/* 宠物基本信息 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">基本信息</h3>
        <form id="petForm" onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">姓名</label>
              <input 
                type="text" 
                name="name" 
                value={editForm.name} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                placeholder="请输入宠物姓名"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">品种</label>
              <input 
                type="text" 
                name="breed" 
                value={editForm.breed} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                placeholder="请输入宠物品种"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">年龄</label>
              <input 
                type="number" 
                name="age" 
                value={editForm.age} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                placeholder="请输入宠物年龄"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">体重 (kg)</label>
              <input 
                type="number" 
                name="weight" 
                value={editForm.weight} 
                onChange={handleInputChange} 
                step="0.1"
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
                placeholder="请输入宠物体重"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">性别</label>
            <select 
              name="gender" 
              value={editForm.gender} 
              onChange={handleInputChange} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
            >
              <option value="公">公</option>
              <option value="母">母</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">简介</label>
            <textarea 
              name="bio" 
              value={editForm.bio} 
              onChange={handleInputChange} 
              rows={4} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入宠物简介"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">习性（用逗号分隔）</label>
            <textarea 
              name="habits" 
              value={editForm.habits} 
              onChange={handleInputChange} 
              rows={4} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入宠物习性，如：喜欢玩球，爱喝水"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">食物偏好</label>
            <input 
              type="text" 
              name="foodPreference" 
              value={editForm.foodPreference} 
              onChange={handleInputChange} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入宠物食物偏好"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">特殊需求</label>
            <input 
              type="text" 
              name="specialNeeds" 
              value={editForm.specialNeeds} 
              onChange={handleInputChange} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入宠物特殊需求"
            />
          </div>
        </form>
      </div>

      {/* 健康信息 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">健康信息</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">疫苗</label>
              <select 
                name="vaccinations" 
                value={editForm.vaccinations} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              >
                <option value="true">已接种</option>
                <option value="false">未接种</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">疫苗日期</label>
              <input 
                type="date" 
                name="vaccinationDate" 
                value={editForm.vaccinationDate} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">驱虫</label>
              <select 
                name="deworming" 
                value={editForm.deworming} 
                onChange={handleInputChange}
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              >
                <option value="true">已驱虫</option>
                <option value="false">未驱虫</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">驱虫日期</label>
              <input 
                type="date" 
                name="dewormingDate" 
                value={editForm.dewormingDate} 
                onChange={handleInputChange} 
                className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">健康状况</label>
            <input 
              type="text" 
              name="healthStatus" 
              value={editForm.healthStatus} 
              onChange={handleInputChange} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入宠物健康状况"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">医疗史（用逗号分隔）</label>
            <textarea 
              name="medicalHistory" 
              value={editForm.medicalHistory} 
              onChange={handleInputChange} 
              rows={4} 
              className="w-full px-4 py-3 border-2 border-foreground/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors bg-background"
              placeholder="请输入宠物医疗史，如：2025-12-01 接种狂犬疫苗，2025-06-10 常规体检"
            />
          </div>
          
          <button 
            type="submit" 
            className="retro-btn w-full py-3 font-medium"
            disabled={loading}
          >
            {loading ? '保存中...' : '保存宠物资料'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewPetPage;