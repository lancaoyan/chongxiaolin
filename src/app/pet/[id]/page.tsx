'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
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

const PetProfilePage = () => {
  const params = useParams();
  const router = useRouter();
  const petId = params.id as string;
  
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    breed: '',
    age: '',
    weight: '',
    gender: '',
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

  useEffect(() => {
    // 模拟获取宠物数据
    const fetchPetData = async () => {
      try {
        // 模拟API请求延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 模拟数据
        const mockPets: Pet[] = [
          {
            id: 1,
            name: '大黄',
            breed: '金毛',
            age: 2,
            weight: 30,
            gender: '公',
            bio: '活泼开朗，喜欢运动，非常友好，是家里的开心果。',
            habits: ['喜欢玩球', '爱喝水', '早睡早起', '喜欢散步'],
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20avatar&image_size=square',
            photos: [
              'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20golden%20retriever%20dog%20playing%20in%20park&image_size=landscape_16_9',
              'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=golden%20retriever%20dog%20sleeping%20on%20couch&image_size=landscape_16_9'
            ],
            vaccinations: true,
            vaccinationDate: '2026-01-15',
            deworming: true,
            dewormingDate: '2026-02-10',
            healthStatus: '健康',
            medicalHistory: ['2025-12-01 接种狂犬疫苗', '2025-06-10 常规体检'],
            specialNeeds: '无特殊需求',
            foodPreference: '喜欢吃鸡肉和蔬菜'
          },
          {
            id: 2,
            name: '小泰迪',
            breed: '泰迪',
            age: 1,
            weight: 5,
            gender: '母',
            bio: '聪明可爱，小巧玲珑，喜欢撒娇，是家里的小公主。',
            habits: ['喜欢抱抱', '爱吃零食', '爱睡觉', '喜欢照镜子'],
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20teddy%20dog%20avatar&image_size=square',
            photos: [
              'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20teddy%20dog%20wearing%20bow&image_size=landscape_16_9',
              'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=teddy%20dog%20playing%20with%20toys&image_size=landscape_16_9'
            ],
            vaccinations: true,
            vaccinationDate: '2026-01-20',
            deworming: true,
            dewormingDate: '2026-02-15',
            healthStatus: '健康',
            medicalHistory: ['2025-12-05 接种狂犬疫苗', '2025-07-01 常规体检'],
            specialNeeds: '无特殊需求',
            foodPreference: '喜欢吃牛肉和水果'
          }
        ];
        
        // 查找对应的宠物
        const foundPet = mockPets.find(p => p.id === parseInt(petId));
        if (foundPet) {
                  setPet(foundPet);
                  // 初始化编辑表单
                setEditForm({
                  name: foundPet.name,
                  breed: foundPet.breed,
                  age: foundPet.age.toString(),
                  weight: foundPet.weight.toString(),
                  gender: foundPet.gender,
                  bio: foundPet.bio,
                  habits: foundPet.habits.join('，'),
                  vaccinations: foundPet.vaccinations ? 'true' : 'false',
                  deworming: foundPet.deworming ? 'true' : 'false',
                  vaccinationDate: foundPet.vaccinationDate || '',
                  dewormingDate: foundPet.dewormingDate || '',
                  healthStatus: foundPet.healthStatus,
                  medicalHistory: foundPet.medicalHistory.join('，'),
                  specialNeeds: foundPet.specialNeeds,
                  foodPreference: foundPet.foodPreference
                });
        // 初始化预览照片
        setPreviewPhotos([...foundPet.photos]);
        } else {
          alert('未找到该宠物信息');
          router.push('/me');
        }
      } catch (error) {
        console.error('获取宠物信息失败:', error);
        alert('获取宠物信息失败，请重试');
        router.push('/me');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPetData();
  }, [petId, router]);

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
      
      // 更新宠物信息
      if (pet) {
        const updatedPet: Pet = {
          ...pet,
          name: editForm.name,
          breed: editForm.breed,
          age: parseInt(editForm.age),
          weight: parseFloat(editForm.weight),
          gender: editForm.gender,
          bio: editForm.bio,
          habits: editForm.habits.split('，').filter(habit => habit.trim() !== ''),
          avatar: previewImage || pet.avatar,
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
        setPet(updatedPet);
        setIsEditing(false);
        alert('宠物信息保存成功！');
      }
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请重试！');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full bg-gray-200 animate-pulse mb-4"></div>
          <div className="w-40 h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="w-60 h-4 bg-gray-200 rounded animate-pulse mb-6"></div>
          <div className="w-full max-w-md space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-full h-12 bg-gray-200 rounded animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-center h-96">
          <h2 className="text-xl font-bold mb-4">宠物信息不存在</h2>
          <button 
            className="btn-primary"
            onClick={() => router.push('/me')}
          >
            返回我的页面
          </button>
        </div>
      </div>
    );
  }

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
        <h1 className="text-2xl font-bold">宠物资料</h1>
        <button 
          className="retro-btn py-2 px-6 text-sm"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? '取消' : '编辑'}
        </button>
      </div>

      {/* 宠物头像 */}
      <div className="flex flex-col items-center mb-10">
        <div 
          className="w-36 h-36 rounded-full overflow-hidden mb-6 cursor-pointer hover:opacity-90 transition-opacity border-2 border-foreground/30"
          onClick={isEditing ? handleAvatarClick : undefined}
        >
          <Image 
            src={previewImage || pet.avatar} 
            alt={pet.name} 
            width={144} 
            height={144} 
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <h2 className="text-2xl font-bold mb-3">{pet.name}</h2>
        <p className="text-sm text-foreground/80">{pet.breed} - {pet.age}岁</p>
        {isEditing && (
          <p className="text-sm text-foreground/60 mt-2">点击更换头像</p>
        )}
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
                  alt={`${pet.name}的照片 ${index + 1}`} 
                  width={200} 
                  height={150} 
                  className="w-full h-full object-cover"
                />
              </div>
              {isEditing && (
                <button 
                  className="absolute top-2 right-2 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center border-2 border-foreground/30 hover:bg-red-500 hover:text-white transition-colors"
                  onClick={() => handleRemovePhoto(index)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          ))}
          {isEditing && (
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
          )}
        </div>
      </div>

      {/* 宠物基本信息 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">基本信息</h3>
        {isEditing ? (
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
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-foreground/80 mb-2">姓名</h3>
                <p className="font-bold text-lg">{pet.name}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground/80 mb-2">品种</h3>
                <p className="font-medium">{pet.breed}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-foreground/80 mb-2">年龄</h3>
                <p className="font-medium">{pet.age}岁</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground/80 mb-2">体重</h3>
                <p className="font-medium">{pet.weight}kg</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-foreground/80 mb-2">性别</h3>
              <p className="font-medium">{pet.gender}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-foreground/80 mb-2">简介</h3>
              <p className="font-medium">{pet.bio}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-foreground/80 mb-3">习性</h3>
              <div className="flex flex-wrap gap-3">
                {pet.habits.map((habit, index) => (
                  <span key={index} className="bg-background border-2 border-foreground/30 text-foreground text-sm px-4 py-2 rounded-full">
                    {habit}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-foreground/80 mb-2">食物偏好</h3>
              <p className="font-medium">{pet.foodPreference}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-foreground/80 mb-2">特殊需求</h3>
              <p className="font-medium">{pet.specialNeeds}</p>
            </div>
          </div>
        )}
      </div>

      {/* 健康信息 */}
      <div className="retro-card mb-10">
        <h3 className="text-lg font-bold mb-6">健康信息</h3>
        {isEditing ? (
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
              type="button" 
              className="retro-btn w-full py-3 font-medium"
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? '保存中...' : '保存修改'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-foreground/80 mb-2">疫苗</h3>
                <p className={pet.vaccinations ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                  {pet.vaccinations ? '已接种' : '未接种'}
                </p>
                {pet.vaccinationDate && (
                  <p className="text-xs text-foreground/60 mt-1">接种日期：{pet.vaccinationDate}</p>
                )}
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground/80 mb-2">驱虫</h3>
                <p className={pet.deworming ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                  {pet.deworming ? '已驱虫' : '未驱虫'}
                </p>
                {pet.dewormingDate && (
                  <p className="text-xs text-foreground/60 mt-1">驱虫日期：{pet.dewormingDate}</p>
                )}
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-foreground/80 mb-2">健康状况</h3>
              <p className="font-medium">{pet.healthStatus}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-foreground/80 mb-3">医疗史</h3>
              <div className="space-y-2">
                {pet.medicalHistory.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="mt-1 w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                    <p className="font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetProfilePage;