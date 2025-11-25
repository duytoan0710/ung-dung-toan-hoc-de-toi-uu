
import React from 'react';
import type { SidebarItemType, ContentDataType, ContentItemType } from './types';

const BookOpenIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const TargetIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a12.022 12.022 0 00-12 0m12 0a12.022 12.022 0 01-12 0" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const ChartBarIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const BeakerIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>
);

const PuzzleIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
  </svg>
);

const CubeTransparentIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2 1m2-1l-2-1M4 7l2 1M4 7l2-1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1m2 1l2-1m-2 1v-2.5M18 18l2-1m-2 1l-2-1m2 1v-2.5" />
  </svg>
);

const SparklesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const FunctionIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 10a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
);

const TrendingUpIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);

const CogIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const GlobeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.7 9.3l.16-.295A18.056 18.056 0 0112 5.454a18.057 18.057 0 014.14.551l.16.295m-8.44 0l-2.08 2.087m8.44 0l2.08 2.087M5 11a7 7 0 1014 0H5z" />
    </svg>
);

export const SIDEBAR_ITEMS: SidebarItemType[] = [
  { id: 'section-1', title: 'Giới thiệu chung', icon: <BookOpenIcon className="w-5 h-5" /> },
  { id: 'section-2', title: 'Tối ưu bằng Đạo hàm', icon: <SparklesIcon className="w-5 h-5" /> },
  { id: 'section-3', title: 'Quy hoạch tuyến tính', icon: <ChartBarIcon className="w-5 h-5" /> },
  { id: 'section-4', title: 'Ví dụ thực tiễn', icon: <BeakerIcon className="w-5 h-5" /> },
  { id: 'section-6', title: 'Thử thách', icon: <TargetIcon className="w-5 h-5" /> },
  { id: 'section-7', title: 'Mô phỏng', icon: <CubeTransparentIcon className="w-5 h-5" /> },
];

export const CONTENT_DATA: ContentDataType = {
  mainTitle: "Hành Trình Tối Ưu Hóa:",
  highlightedTitle: "Từ Lý Thuyết Đến Thực Tiễn",
  introSection: {
      opening: [
        "Mỗi ngày, bạn có bao giờ tự hỏi: Đi con đường nào đến trường nhanh nhất? Phân bổ thời gian học và chơi sao cho hiệu quả? Làm thế nào để mua được món đồ yêu thích với chi phí thấp nhất?",
        "Nếu có, xin chúc mừng! Bạn đã vô thức thực hành 'tối ưu hóa' - một nghệ thuật và khoa học về việc đưa ra quyết định tốt nhất trong những điều kiện ràng buộc. Đó không phải là điều gì xa vời, mà là một kỹ năng thiết yếu trong cuộc sống."
      ],
      bridge: [
        "Tuy nhiên, khi các bài toán trở nên phức tạp hơn – một doanh nghiệp muốn tối đa hóa lợi nhuận với nguồn vốn hữu hạn, một kỹ sư cần thiết kế cây cầu vững chắc nhất với lượng vật liệu tối thiểu, một nhà khoa học dữ liệu tìm cách huấn luyện mô hình trí tuệ nhân tạo chính xác nhất – thì chỉ dựa vào trực giác thôi là chưa đủ.",
        "Đây là lúc Toán học tỏa sáng! Chuyên đề này chính là chìa khóa giúp bạn mở ra cánh cửa của tư duy tối ưu. Chúng ta sẽ cùng nhau khám phá những công cụ toán học mạnh mẽ, biến những vấn đề 'hóc búa' của thực tế thành những lời giải thanh lịch và hiệu quả."
      ],
      learnTitle: "Trong hành trình này, bạn sẽ:",
      learnItems: [
        {
            text: "Khám Phá Sức Mạnh Của Đạo Hàm",
            detail: "Học cách 'dò' tìm những điểm cao nhất của 'đỉnh núi' lợi nhuận và điểm thấp nhất của 'thung lũng' chi phí.",
            icon: <TrendingUpIcon className="w-8 h-8 text-white" />
        },
        {
            text: "Làm Chủ Quy Hoạch Tuyến Tính",
            detail: "Trở thành một nhà chiến lược, phân bổ các nguồn lực (thời gian, tiền bạc, nguyên liệu) một cách thông minh và hiệu quả nhất.",
            icon: <CogIcon className="w-8 h-8 text-white" />
        },
        {
            text: "Giải Mã Các Bài Toán Thực Tiễn",
            detail: "Áp dụng kiến thức vào các tình huống thực tế trong kinh tế, sản xuất, vận tải, và nhiều lĩnh vực hấp dẫn khác.",
            icon: <GlobeIcon className="w-8 h-8 text-white" />
        },
      ],
      callToAction: "Bạn đã sẵn sàng để trang bị một siêu năng lực tư duy mới chưa? Hãy bắt đầu hành trình khám phá!"
  },
  timelineTitle: "Các Công Cụ Toán Học Chính",
  items: [
    {
      id: 'content-1',
      title: 'Vận dụng Đạo hàm: Tìm điểm Cực trị',
      description: 'Mã Định Danh: 020112.0802',
      details: 'Sử dụng đạo hàm để tìm giá trị lớn nhất và nhỏ nhất của một hàm số, qua đó giải quyết các bài toán tối ưu trong thực tiễn và kinh tế. Phương pháp này giúp xác định các điểm cực trị, là chìa khóa để tối ưu hóa chi phí sản xuất, lợi nhuận, khoảng cách, thời gian, và nhiều yếu tố khác.',
      icon: <SparklesIcon className="w-8 h-8 text-white" />
    },
    {
      id: 'content-2',
      title: 'Quy hoạch Tuyến tính: Giải quyết bài toán ràng buộc',
      description: 'Mã Định Danh: 020112.0801',
      details: 'Áp dụng hệ bất phương trình bậc nhất để mô hình hóa và giải quyết các bài toán quy hoạch tuyến tính. Đây là công cụ hữu hiệu để tìm phương án tối ưu cho một mục tiêu cho trước (ví dụ: lợi nhuận cao nhất) khi phải đối mặt với nhiều điều kiện ràng buộc (ví dụ: nguồn lực có hạn).',
      icon: <FunctionIcon className="w-8 h-8 text-white" />
    }
  ]
};
