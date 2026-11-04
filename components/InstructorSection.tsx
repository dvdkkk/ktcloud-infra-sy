import React, { useRef, useState, useEffect } from 'react';
import { UserCheck, Briefcase, Award, GraduationCap, Building2, School, Star } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const Reveal: React.FC<RevealProps> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const InstructorSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const instructorImgUrl = "https://postfiles.pstatic.net/MjAyNjExMDRfMjY5/MDAxNzkzNzc5Mjc2OTQ3.MuwfYeZHqUVquWbTvZbKnDiYzBZ-mBkpj6Dqpqg7bzog.hZ-Jv7Zq0kX_3f2zNsrOP4BTzWOwr2_7rikik4uuStsg.PNG/kbt_teacher1.png?type=w966";

  const satisfactionData = [
    { label: "전반적 만족도", score: "4.9" },
    { label: "훈련내용", score: "4.9" },
    { label: "훈련교사", score: "5.0" },
    { label: "훈련방법", score: "4.8" },
    { label: "시설장비", score: "4.6" },
    { label: "행정서비스", score: "4.9" },
    { label: "취업지원", score: "4.7" },
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      <div className="container mx-auto px-4 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-red-600 mb-4">
              <GraduationCap size={14} />
              <span className="text-xs font-bold tracking-wide uppercase">Instructor</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              탄탄한 기술과<br />
              <span className="text-red-600">경험을 지닌 전문 강사</span>
            </h2>
          </div>
        </Reveal>

        <div className="max-w-5xl mx-auto bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 md:p-12 shadow-2xl backdrop-blur-sm">
          {/* 강사 프로필 헤더 */}
          <div className="text-center mb-10">
            {!imgError ? (
              <img 
                src={instructorImgUrl} 
                alt="김범택 강사" 
                className="w-36 h-36 rounded-full mx-auto mb-4 object-cover border-2 border-red-600/50 shadow-xl" 
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-36 h-36 rounded-full mx-auto mb-4 bg-zinc-800 border-2 border-red-600/50 shadow-xl flex items-center justify-center">
                <UserCheck size={54} className="text-red-500" />
              </div>
            )}
            <h3 className="text-2xl md:text-3xl font-black text-white">
              김범택 <span className="text-red-500 text-lg md:text-xl font-bold ml-1">| 강사</span>
            </h3>
            <p className="text-zinc-300 font-medium text-sm md:text-base mt-1.5">
              클라우드 구축 및 컨설팅 전문가
            </p>
          </div>
          
          {/* 전문 스킬 태그 */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {['클라우드 엔지니어링', '보안', '가상화', '인공지능'].map(skill => (
              <span key={skill} className="bg-zinc-800/80 border border-zinc-700/60 text-zinc-200 px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wide">
                {skill}
              </span>
            ))}
          </div>

          {/* 수강 만족도 평가 요약 박스 */}
          <div className="mb-12 bg-gradient-to-br from-zinc-900/90 to-zinc-950/90 p-5 md:p-7 rounded-2xl border border-zinc-800 shadow-inner">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4 border-b border-zinc-800/80 mb-5">
              <div className="flex items-center gap-2 text-white font-bold text-sm md:text-base">
                <Star size={18} className="text-yellow-400 fill-yellow-400" />
                <span>수강생 만족도 및 평가 통계</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs md:text-sm text-zinc-300">
                <span className="bg-zinc-800/70 px-3 py-1 rounded-full border border-zinc-700/40">
                  총 수강 인원: <strong className="text-white">26명</strong> | 평균만족도: <strong className="text-red-400">4.9점</strong>
                </span>
                <span className="bg-zinc-800/70 px-3 py-1 rounded-full border border-zinc-700/40">
                  총 평가인원: <strong className="text-white">23명</strong> | 평가참여율: <strong className="text-red-400">88.5%</strong>
                </span>
              </div>
            </div>

            {/* 만족도 항목 표 */}
            <div className="overflow-x-auto relative pb-1">
              <div className="md:hidden text-center text-zinc-500 text-xs mb-2">← 좌우로 스크롤하여 확인하세요 →</div>
              <table className="w-full text-center text-zinc-300 text-xs md:text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900/40 text-zinc-400">
                    {satisfactionData.map((item, idx) => (
                      <th key={idx} className="p-2.5 font-medium">{item.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    {satisfactionData.map((item, idx) => (
                      <td key={idx} className="p-3 font-bold text-white text-sm md:text-base">
                        <span className="inline-block px-2.5 py-1 rounded-md bg-zinc-800/60 text-yellow-300 border border-zinc-700/40">
                          {item.score}
                        </span>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 상세 이력 그리드 */}
          <div className="grid md:grid-cols-2 gap-6 border-t border-zinc-800 pt-10">
            {/* 주요경력 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 text-white">
                  <Briefcase size={20} className="text-red-500" />
                  <h4 className="text-lg font-bold">주요경력</h4>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-red-500 font-bold text-xs uppercase tracking-wider mb-1.5">현재</p>
                    <ul className="text-zinc-300 text-sm space-y-1">
                      <li className="flex items-start gap-1.5">
                        <span className="text-red-500 font-bold">·</span>
                        <span>(現) kt Cloud 클라우드 인프라 전임강의</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-red-500 font-bold">·</span>
                        <span>(現) 클라우드분야 컨설팅 및 구축강의 프리랜서</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-zinc-400 font-bold text-xs uppercase tracking-wider mb-1.5">이전</p>
                    <ul className="text-zinc-400 text-sm space-y-1">
                      <li className="flex items-start gap-1.5">
                        <span className="text-zinc-500 font-bold">·</span>
                        <span>(前) kt Cloud 클라우드 인프라 전임강의 (1회차,4회차)</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-zinc-500 font-bold">·</span>
                        <span>(前) 하니웰 코리아 네트워크 보안 구축 및 운영</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-zinc-500 font-bold">·</span>
                        <span>(前) 시스코코리아 무선라우터 개발 및 최적화</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-zinc-500 font-bold">·</span>
                        <span>(前) 글로벌널리지 네트워크㈜ 네트워크, 서버, 가상화</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* 기업 강의 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 text-white">
                  <Building2 size={20} className="text-red-500" />
                  <h4 className="text-lg font-bold">기업 강의</h4>
                </div>
                <ul className="text-zinc-300 text-sm space-y-2">
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[KaKao] Kakao 클라우드 엔지니어링 과정</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[신세계아이엔씨] 클라우드 강의</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[CJ올리브네트웍스] 클라우드 강의</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>aws, 컨테이너, 쿠버네티스 강의</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 대학 강의 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 text-white">
                  <School size={20} className="text-red-500" />
                  <h4 className="text-lg font-bold">대학 강의</h4>
                </div>
                <div className="space-y-2 text-zinc-300 text-sm">
                  <p className="leading-relaxed">
                    · 강원대, 계명대, 전남대, 경기대, 아주대, 성균관대 등
                  </p>
                  <p className="text-zinc-400 text-xs">
                    · 클라우드 강의
                  </p>
                </div>
              </div>
            </div>

            {/* 강의 경력 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 text-white">
                  <Award size={20} className="text-red-500" />
                  <h4 className="text-lg font-bold">강의 경력</h4>
                </div>
                <ul className="text-zinc-300 text-sm space-y-1.5">
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[IITP 혁신성장 인재 양성사업] 클라우드 강의</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[한국폴리텍대학] 하이테크 프로젝트 진행</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>K-Software Empowerment BootCamp(KSEB)</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>AWS 클라우드엔지니어링</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-500 font-bold">·</span>
                    <span>SK텔레콤, 신한 등 기업 재직자 강의</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-zinc-400 font-medium text-xs pt-1">
                      · 이외 다수 클라우드, 보안 관련 강의
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-zinc-500 text-xs mt-8 text-center">
            ※ 운영상의 이유로 강사가 변경될 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
};
