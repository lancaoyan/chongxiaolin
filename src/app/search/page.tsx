'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';

interface SearchResult {
  id: number;
  type: 'walker' | 'guide';
  nickname?: string;
  avatar?: string;
  price?: number;
  hours?: string;
  experience?: string;
  bio?: string;
  services?: string[];
  rating?: number;
  reviews?: number;
  title?: string;
  category?: string;
  content?: string;
  image?: string;
  isFavorite?: boolean;
}

const SearchContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [type, setType] = useState<'walker' | 'guide' | 'all'>(searchParams.get('type') as 'walker' | 'guide' | 'all' || 'all');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || '');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // 搜索类别选项
  const categories = [
    { value: '', label: '全部分类' },
    { value: '护理', label: '护理' },
    { value: '训练', label: '训练' },
    { value: '饮食', label: '饮食' },
    { value: '健康', label: '健康' },
    { value: '行为', label: '行为' },
  ];

  // 搜索功能
  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        keyword,
        type,
        category,
        minPrice,
        maxPrice,
        minRating,
      });

      // 更新URL参数
      router.push(`/search?${params.toString()}`);

      // 调用搜索API
      const response = await fetch(`/api/search?${params.toString()}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '搜索失败');
      }

      const data = await response.json();
      setResults(data.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : '搜索失败');
    } finally {
      setLoading(false);
    }
  };

  // 当URL参数变化时，重新搜索
  useEffect(() => {
    handleSearch();
  }, []);

  // 重置筛选条件
  const handleReset = () => {
    setType('all');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating('');
    handleSearch();
  };

  // 渲染遛狗师结果
  const renderWalkerResult = (result: SearchResult) => {
    return (
      <div key={result.id} className="retro-card p-4">
        <div className="flex items-start space-x-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-foreground/30 flex-shrink-0">
            <Image 
              src={result.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pet%20owner%20avatar%20placeholder&image_size=square'} 
              alt={result.nickname || '用户头像'} 
              width={80} 
              height={80} 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-2">{result.nickname || '用户'}</h3>
            <div className="flex items-center space-x-4 mb-2">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-medium">{result.rating}</span>
                <span className="text-foreground/80 text-sm ml-1">({result.reviews}条评价)</span>
              </div>
              <div className="text-foreground/80">
                经验：{result.experience}
              </div>
            </div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-primary font-bold">¥{result.price}/次</div>
              <div className="text-foreground/80 text-sm">服务时间：{result.hours}</div>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {result.services?.map((service, index) => (
                <span key={index} className="retro-tag">{service}</span>
              ))}
            </div>
            <p className="text-sm text-foreground/60 line-clamp-2">{result.bio}</p>
            <div className="mt-4 flex space-x-2">
              <button 
                className="retro-btn py-1 px-4 text-sm"
                onClick={() => router.push(`/walker/${result.id}`)}
              >
                查看详情
              </button>
              <button 
                className="retro-btn py-1 px-4 text-sm"
                onClick={() => router.push(`/order/${result.id}`)}
              >
                立即下单
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // 渲染养宠指南结果
  const renderGuideResult = (result: SearchResult) => {
    return (
      <div key={result.id} className="retro-card p-4">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="w-full md:w-1/3 h-40 rounded-md overflow-hidden border-2 border-foreground/20">
            <Image 
              src={result.image || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pet%20guide%20placeholder&image_size=landscape_4_3'} 
              alt={result.title || '养宠指南'} 
              width={300} 
              height={200} 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-lg">{result.title || '养宠指南'}</h3>
              <span className="retro-tag">{result.category || '其他'}</span>
            </div>
            <p className="text-foreground/80 mb-4 line-clamp-3">{result.content || '暂无内容'}</p>
            <button 
              className="retro-btn py-1 px-4 text-sm"
              onClick={() => router.push(`/guide?id=${result.id}`)}
            >
              查看详情
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 main-content">
      {/* 头部 */}
      <div className="flex justify-between items-center mb-10">
        <button 
          className="flex items-center text-foreground hover:text-primary"
          onClick={() => router.back()}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h1 className="text-2xl font-bold">搜索</h1>
        <div className="w-6"></div> {/* 占位元素，保持标题居中 */}
      </div>

      {/* 搜索表单 */}
      <div className="retro-card p-4 mb-6">
        <form onSubmit={(e) => {
          e.preventDefault();
          handleSearch(e);
        }} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="请输入搜索关键词..."
              className="w-full px-4 py-3 pl-10 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-foreground/40 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          <div className="flex items-center space-x-2">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as 'walker' | 'guide' | 'all')}
              className="flex-1 px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">全部类型</option>
              <option value="walker">遛狗师</option>
              <option value="guide">养宠指南</option>
            </select>
            <button 
              type="submit" 
              className="retro-btn py-2 px-6"
              disabled={loading}
            >
              {loading ? '搜索中...' : '搜索'}
            </button>
          </div>
        </form>

        {/* 筛选按钮 */}
        <button 
          className="retro-btn w-full py-2 mt-4 text-sm"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? '收起筛选' : '展开筛选'}
        </button>

        {/* 筛选条件 */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-foreground/10 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {type === 'guide' && (
                <div>
                  <label className="block text-foreground/80 mb-2">
                    指南分类
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>
              )}
              {type === 'walker' && (
                <>
                  <div>
                    <label className="block text-foreground/80 mb-2">
                      价格范围 (¥)
                    </label>
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        placeholder="最低"
                        className="flex-1 px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        placeholder="最高"
                        className="flex-1 px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-foreground/80 mb-2">
                      最低评分
                    </label>
                    <select
                      value={minRating}
                      onChange={(e) => setMinRating(e.target.value)}
                      className="w-full px-4 py-2 border border-foreground/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">不限</option>
                      <option value="3">3星及以上</option>
                      <option value="4">4星及以上</option>
                      <option value="4.5">4.5星及以上</option>
                    </select>
                  </div>
                </>
              )}
            </div>
            <div className="flex space-x-2">
              <button 
                className="retro-btn py-2 px-4 flex-1"
                onClick={handleSearch}
                disabled={loading}
              >
                应用筛选
              </button>
              <button 
                className="retro-btn py-2 px-4 flex-1"
                onClick={handleReset}
              >
                重置
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 搜索结果 */}
      {error && (
        <div className="retro-card p-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        </div>
      )}

      {loading ? (
        <div className="retro-card p-6">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
                <div className="w-3/4 h-4 bg-gray-200 rounded mb-4"></div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="w-full h-3 bg-gray-200 rounded"></div>
                  <div className="w-full h-3 bg-gray-200 rounded"></div>
                  <div className="w-full h-3 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {results.length === 0 ? (
            <div className="retro-card p-12 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-foreground/40 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="text-xl font-bold mb-2">未找到结果</h3>
              <p className="text-foreground/60">请尝试调整搜索条件或关键词</p>
            </div>
          ) : (
            results.map((result) => {
              if (result.type === 'walker') {
                return renderWalkerResult(result);
              } else {
                return renderGuideResult(result);
              }
            })
          )}
        </div>
      )}
    </div>
  );
};

const SearchPage = () => {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <SearchContent />
    </Suspense>
  );
};

export default SearchPage;