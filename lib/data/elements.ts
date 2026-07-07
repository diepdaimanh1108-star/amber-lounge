export interface Element {
  id: string;
  name: string;
  heading: string;
  theme: string;
  accentColor: string;
  story: string;
  mood: string[];
  fragrance: string[];
  reminder: string;
  journalPrompt: string;
}

export const elements: Element[] = [
  {
    id: 'kim',
    name: 'KIM',
    heading: 'BE CLEAR.',
    theme: 'Pearl White',
    accentColor: '#F5F5F0',
    story: `Có những ngày đầu óc mở hơn một trăm tab.

Công việc.

Deadline.

Tiền.

Tương lai.

Không cần giải quyết tất cả tối nay.

Hãy hít một hơi thật sâu.

Ngày mai vẫn còn ở đó.`,
    mood: ['Clarity', 'Focus', 'Minimal', 'Morning'],
    fragrance: ['White Tea', 'Cotton', 'Bergamot', 'White Musk'],
    reminder: 'Không phải mọi chuyện đều cần có đáp án hôm nay.',
    journalPrompt: 'Hôm nay bạn muốn buông bỏ điều gì?',
  },
  {
    id: 'moc',
    name: 'MOC',
    heading: 'KEEP GROWING.',
    theme: 'Emerald Forest',
    accentColor: '#2D5A4A',
    story: `Cây không nở hoa vì nhìn sang khu vườn bên cạnh.

Con người cũng vậy.

Đi chậm không sao.

Chỉ cần đừng dừng lại.`,
    mood: ['Growth', 'Nature', 'Fresh'],
    fragrance: ['Fig Leaf', 'Green Tea', 'Moss', 'Cedar'],
    reminder: 'Sự phát triển không phải là cuộc đua.',
    journalPrompt: 'Bạn muốn phát triển điều gì tiếp theo?',
  },
  {
    id: 'thuy',
    name: 'THUY',
    heading: 'LET IT FLOW.',
    theme: 'Midnight Ocean',
    accentColor: '#1A3A52',
    story: `Có những điều càng giữ càng mệt.

Thả lỏng.

Để mọi thứ tìm đúng dòng chảy của nó.`,
    mood: ['Peace', 'Ocean', 'Night', 'Flow'],
    fragrance: ['Sea Salt', 'Rain', 'Sage', 'Driftwood'],
    reminder: 'Tự do bắt đầu bằng việc buông bỏ.',
    journalPrompt: 'Điều gì bạn cần thả lỏng ngay bây giờ?',
  },
  {
    id: 'hoa',
    name: 'HOA',
    heading: 'STAY BOLD.',
    theme: 'Ruby Wine',
    accentColor: '#A83860',
    story: `Đừng sống nhỏ lại để vừa với kỳ vọng của người khác.

Nếu phải cháy.

Hãy cháy vì điều mình yêu.`,
    mood: ['Passion', 'Energy', 'Confidence', 'Night'],
    fragrance: ['Black Cherry', 'Leather', 'Dark Musk', 'Patchouli'],
    reminder: 'Độ lớn của bạn không bao giờ là quá nhiều.',
    journalPrompt: 'Bạn muốn cháy vì điều gì?',
  },
  {
    id: 'tho',
    name: 'THO',
    heading: 'FIND YOUR GROUND.',
    theme: 'Amber Honey',
    accentColor: '#B8860B',
    story: `Không phải lúc nào cũng cần đi thật xa để tìm thấy bình yên.

Đôi khi.

Một căn phòng.

Một bản nhạc.

Một ánh nến.

Là đủ.`,
    mood: ['Balance', 'Warm', 'Home', 'Comfort'],
    fragrance: ['Amber', 'Tonka', 'Vanilla', 'Sandalwood'],
    reminder: 'Tĩnh lặng có thể được tìm thấy ngay đây, ngay bây giờ.',
    journalPrompt: 'Nơi nào làm bạn cảm thấy bình yên nhất?',
  },
];
