import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Layers, Globe, CheckCircle2, UserCheck, Rocket } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';
import { ImageCarousel } from './ImageCarousel';

export const IntroSection: React.FC = () => {
  const { content } = useContent();
  const { intro } = content;
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const transitionBase = "transition-all duration-500 ease-out transform";
  
  const getStyle = (delay: string) => ({
    className: `${transitionBase} ${delay} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
  });

  const visionPoints = [
    {
      num: '01',
      title: 'AI·머신러닝 & 빅데이터 수요 증가',
      desc: '데이터 기반 의사결정이 보편화되면서 방대한 연산 능력과 빠른 확장성을 제공하는 클라우드의 중요성이 높아지고 있습니다.',
      icon: Cpu
    },
    {
      num: '02',
      title: '인프라 자동화(IaC) & 자동화 혁신',
      desc: '인프라를 코드로 관리하여 운영 효율성을 극대화하고, 안정적이면서도 신속한 배포를 가능하게 합니다.',
      icon: Layers
    },
    {
      num: '03',
      title: '멀티클라우드·엣지 컴퓨팅',
      desc: '여러 클라우드를 동시에 활용하고, 데이터 생성 지점에서 즉시 처리해 속도와 안정성을 강화합니다.',
      icon: Globe
    }
  ];

  const recommendations = [
    '클라우드 인프라 및 시스템 엔지니어 지망생',
    '인프라 자동화(IaC) 역량을 쌓고 싶은 개발자',
    '하이브리드/멀티 클라우드 환경에 관심 있는 IT 전문가'
  ];

  const projectPoints = [
    {
      point: 'POINT 01.',
      title: '함께라서 가능한 스타트업 경험',
      desc: 'TECH UP은 기본 프로젝트 부터 실무 통합프로젝트까지 3회에 걸친 실무 팀프로젝트를 경험 합니다.',
      tags: ['소규모 기업', '다양한 주제', '실무 경험']
    },
    {
      point: 'POINT 02.',
      title: '성장하는 스타트업의 팀 사이즈',
      desc: '팀원과 프로젝트 경험을 통해 역할을 분담하고, 협업하여 실제 조직 운영을 그대로 체험합니다.',
      tags: ['조직 문화', '운영 효율', '협업']
    },
    {
      point: 'POINT 03.',
      title: '실무 수준의 협업 난이도 체험',
      desc: '다양한 기능을 동시에 활용하고 조율합니다. 단일 코드베이스에서 버전 관리와 코드 리뷰, QA까지 수행해 협업을 익힙니다.',
      tags: ['DevOps', '코드 리뷰', '프로세스']
    },
    {
      point: 'POINT 04.',
      title: '7개월 후, 달라진 당신',
      desc: '다양한 협업 프로젝트 경험을 통해 실무 능력을 향상시킵니다. 협업 프로젝트와 kt cloud 멘토링을 통해 복잡한 프로젝트를 완수하는 힘을 기릅니다.',
      tags: ['커리어 성장', '실무 경험', '포트폴리오']
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-black relative border-b border-zinc-900 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent opacity-50"></div>
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/20 via-black to-black pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Main Headline */}
          <h2 className={`text-2xl md:text-4xl lg:text-6xl font-black text-white leading-[1.3] md:leading-[1.15] mb-10 tracking-tight break-keep whitespace-pre-line ${getStyle("delay-100").className}`}>
            {intro.title1}
            <span className="relative inline-block px-2 mx-1">
                <span className="absolute inset-0 bg-red-700 rounded-lg transform translate-y-1"></span>
                <span className="relative text-white">{intro.highlight}</span>
            </span>
            {intro.title2}
          </h2>

          {/* Description */}
          <div className={`inline-block animate-pulse mb-16 ${getStyle("delay-200").className}`}>
            <p className="text-base md:text-xl text-white font-bold leading-relaxed bg-red-700/80 px-6 py-3 rounded-full break-keep">
              {intro.description}
            </p>
          </div>

          {/* Image Carousel */}
          <div className={`mb-24 ${getStyle("delay-300").className}`}>
            <ImageCarousel images={intro.images} />
          </div>

          {/* 1. 클라우드·AI 융합 핵심 기술 */}
          <div className="mb-24">
            <h3 className="text-2xl md:text-4xl font-black text-white leading-tight mb-12 break-keep">
              <span className="text-red-600">클라우드·AI 융합</span><br />
              지금 배워야 할 핵심 기술입니다.
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {visionPoints.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-red-600/40 transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl font-black text-red-600">{item.num}</span>
                      <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-red-500">
                        <Icon size={24} />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-3 break-keep">{item.title}</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed break-keep">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. 국내 최고 수준의 클라우드 인프라 & 추천 대상 */}
          <div className="mb-24 bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 md:p-12 text-left">
            <div className="text-center mb-10">
              <p className="text-zinc-400 text-sm md:text-base font-medium mb-3 break-keep">
                안정적인 환경을 설계하고 확장 가능한 기반을 만드는 길
              </p>
              <h3 className="text-2xl md:text-4xl font-black text-white leading-snug break-keep">
                <span className="text-red-600">국내 최고 수준의 클라우드 인프라</span>를 만든 기술 노하우를<br className="hidden md:block" />
                미래 클라우드 인프라 전문가에게 전수합니다.
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-zinc-950/80 border border-zinc-800 p-6 md:p-8 rounded-2xl">
                <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <Cpu size={20} className="text-red-500 flex-shrink-0" />
                  국내 최대 민간 GPU 클라우드 인프라 운영 경험
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed break-keep">
                  kt cloud는 국내 최대 규모의 민간 GPU 클라우드 인프라를 통해 대규모 연산과 안정적인 서비스 운영 노하우를 축적했습니다. 이 경험을 바탕으로 kt cloud와 Azure 환경을 모두 활용한 멀티 클라우드 운영 및 자동화 기술을 실무 중심으로 교육합니다.
                </p>
              </div>

              <div className="bg-zinc-950/80 border border-zinc-800 p-6 md:p-8 rounded-2xl">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <UserCheck size={20} className="text-red-500 flex-shrink-0" />
                  이런 분께 추천합니다
                </h4>
                <ul className="space-y-3">
                  {recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-zinc-300 text-sm break-keep">
                      <CheckCircle2 size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 3. 조직 문화까지 체득하는 기본부터 실무통합까지 3회 프로젝트 */}
          <div>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-red-600 mb-4">
                <Rocket size={14} />
                <span className="text-xs font-bold tracking-wide uppercase">Team Project</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black text-white leading-tight break-keep">
                조직 문화까지 체득하는<br />
                <span className="text-red-600">기본부터 실무통합까지 3회 프로젝트</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {projectPoints.map((item) => (
                <div
                  key={item.point}
                  className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-red-600/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-red-500 font-black text-xs tracking-widest uppercase block mb-2">
                      {item.point}
                    </span>
                    <h4 className="text-xl font-bold text-white mb-3 break-keep">{item.title}</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed break-keep mb-6">{item.desc}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/80">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs font-semibold px-3 py-1 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
