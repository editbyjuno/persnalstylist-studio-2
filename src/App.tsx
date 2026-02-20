import React, { useState, useRef, useEffect } from 'react';
import { Upload, Ruler, Weight, User, Loader2, RefreshCcw, Sun, Moon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import './App.css';

interface UserInfo {
  height: string;
  weight: string;
  image: string | null;
}

const App: React.FC = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    height: '',
    weight: '',
    image: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Only allow numbers
    if (value === '' || /^\d*$/.test(value)) {
      setUserInfo((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserInfo((prev) => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userInfo.height && userInfo.weight && userInfo.image) {
      setIsLoading(true);
      setReport(null);

      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(userInfo),
        });

        if (!response.ok) {
          throw new Error('Analysis failed');
        }

        const data = await response.json();
        setReport(data.report);
      } catch (error) {
        console.error('Error:', error);
        alert('스타일 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      } finally {
        setIsLoading(false);
      }
    } else {
      alert('모든 정보를 입력하고 사진을 업로드해주세요.');
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    setReport(null);
    setUserInfo({ height: '', weight: '', image: null });
  };

  if (report) {
    return (
      <div className="app-container">
        <div className="card report-card">
          <div className="report-header">
            <h2>✨ 퍼스널 스타일링 리포트</h2>
            <button className="btn-secondary" onClick={handleReset}>
              <RefreshCcw size={16} /> 다시 하기
            </button>
          </div>
          <div className="report-content">
            <ReactMarkdown>{report}</ReactMarkdown>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-top">
          <h1>Personal Stylist</h1>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
        <p>당신만을 위한 맞춤형 스타일링 제안을 시작해보세요.</p>
      </header>

      <form className="card form-card" onSubmit={handleSubmit}>
        <div className="image-upload-section" onClick={triggerFileUpload}>
          {userInfo.image ? (
            <div className="preview-container">
              <img src={userInfo.image} alt="Profile Preview" className="preview-image" />
              <div className="change-overlay">사진 변경</div>
            </div>
          ) : (
            <div className="upload-placeholder">
              <Upload size={48} />
              <p>전신 사진을 업로드해 주세요</p>
              <span>클릭하여 파일 선택</span>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            ref={fileInputRef}
            style={{ display: 'none' }}
          />
        </div>

        <div className="input-group">
          <div className="input-field">
            <label>
              <Ruler size={18} /> 키 (cm)
            </label>
            <input
              type="text"
              name="height"
              placeholder="예: 175"
              value={userInfo.height}
              onChange={handleInputChange}
            />
          </div>

          <div className="input-field">
            <label>
              <Weight size={18} /> 몸무게 (kg)
            </label>
            <input
              type="text"
              name="weight"
              placeholder="예: 70"
              value={userInfo.weight}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} /> 분석 중...
            </>
          ) : (
            <>
              <User size={20} /> 스타일 분석 시작하기
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default App;
