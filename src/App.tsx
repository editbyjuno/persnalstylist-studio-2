import React, { useState, useRef } from 'react';
import { Upload, Ruler, Weight, User, CheckCircle } from 'lucide-react';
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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInfo.height && userInfo.weight && userInfo.image) {
      setIsSubmitted(true);
      // Simulate API call
      setTimeout(() => {
        console.log('Submitted Data:', userInfo);
      }, 500);
    } else {
      alert('모든 정보를 입력하고 사진을 업로드해주세요.');
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  if (isSubmitted) {
    return (
      <div className="app-container">
        <div className="card success-card">
          <CheckCircle className="success-icon" size={64} />
          <h2>분석 준비 완료!</h2>
          <p>퍼스널 스타일리스트가 당신의 정보를 분석 중입니다.</p>
          <button className="btn-primary" onClick={() => setIsSubmitted(false)}>
            다시 입력하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Personal Stylist</h1>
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

        <button type="submit" className="btn-primary">
          <User size={20} /> 스타일 분석 시작하기
        </button>
      </form>
    </div>
  );
};

export default App;