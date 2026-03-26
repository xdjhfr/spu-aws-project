export const mockDocuments = [
  {
    documentId: 'doc-001',
    fileName: 'lecture-notes-chapter5.pdf',
    fileType: 'pdf',
    status: 'ready',
    createdAt: '2025-03-20T10:00:00Z',
    hasSummary: true,
  },
  {
    documentId: 'doc-002',
    fileName: 'midterm-review-slides.pdf',
    fileType: 'pdf',
    status: 'processing',
    createdAt: '2025-03-21T14:30:00Z',
    hasSummary: false,
  },
  {
    documentId: 'doc-003',
    fileName: 'handwritten-formulas.jpg',
    fileType: 'image',
    status: 'ready',
    createdAt: '2025-03-22T09:15:00Z',
    hasSummary: true,
  },
  {
    documentId: 'doc-004',
    fileName: 'assignment-brief.pdf',
    fileType: 'pdf',
    status: 'error',
    createdAt: '2025-03-23T11:45:00Z',
    hasSummary: false,
  },
]

export const mockSummaries = {
  'doc-001': {
    summary:
      'บทที่ 5 กล่าวถึงโครงสร้างข้อมูลแบบต้นไม้ (Tree Data Structures) ซึ่งเป็นหนึ่งในโครงสร้างพื้นฐานที่สำคัญทางวิทยาการคอมพิวเตอร์ โดยเน้นไปที่ Binary Search Tree (BST), AVL Tree และ B-Tree พร้อมการวิเคราะห์ความซับซ้อนของเวลา (Time Complexity) สำหรับการดำเนินการหลัก ได้แก่ การค้นหา การแทรก และการลบ',
    keyPoints: [
      'Binary Search Tree รับประกัน O(log n) สำหรับการค้นหาเมื่อต้นไม้สมดุล แต่อาจเสื่อมเป็น O(n) ในกรณีเลวร้ายที่สุด',
      'AVL Tree แก้ปัญหาความไม่สมดุลโดยทำการ Rotation หลังทุก Insert/Delete เพื่อรักษา Balance Factor ไม่เกิน ±1',
      'B-Tree ออกแบบสำหรับระบบจัดเก็บข้อมูลบน Disk โดย Node หนึ่งสามารถมีลูกหลายตัว ช่วยลด I/O Operations',
      'In-order Traversal ของ BST ให้ผลลัพธ์เป็นลำดับที่เรียงแล้วเสมอ',
      'การลบโหนดใน BST ที่มีลูกสองตัวต้องหา In-order Successor หรือ In-order Predecessor มาแทน',
    ],
  },
  'doc-003': {
    summary:
      'ภาพถ่ายสูตรคณิตศาสตร์ที่เขียนด้วยมือครอบคลุมเนื้อหาเรื่อง Calculus โดยเฉพาะ Integration Techniques ได้แก่ Integration by Parts, Trigonometric Substitution และ Partial Fractions พร้อมตัวอย่างการใช้งานในแต่ละเทคนิค',
    keyPoints: [
      'Integration by Parts: ∫u dv = uv − ∫v du — ใช้เมื่อ integrand เป็นผลคูณของฟังก์ชันสองชนิด',
      'Trigonometric Substitution ใช้กับ integrand ที่มี √(a²−x²), √(a²+x²) หรือ √(x²−a²)',
      'Partial Fractions ใช้แยก rational function ที่ denominator แยกตัวประกอบได้',
      'สูตร ∫sin²x dx = x/2 − sin(2x)/4 + C ได้จาก Double Angle Identity',
    ],
  },
}

export const mockChat = {
  'doc-001': [
    {
      id: 'msg-001',
      role: 'user',
      content: 'AVL Tree ต่างจาก Binary Search Tree ธรรมดาอย่างไร?',
      timestamp: '2025-03-20T10:05:00Z',
    },
    {
      id: 'msg-002',
      role: 'assistant',
      content:
        'AVL Tree เป็น BST ชนิดพิเศษที่รับประกันความสมดุล (Balanced) ตลอดเวลา ข้อแตกต่างหลักคือ:\n\n**BST ธรรมดา:** ไม่มีการควบคุมความสมดุล ในกรณีเลวร้ายที่สุด (เช่น Insert ข้อมูลที่เรียงลำดับแล้ว) จะกลายเป็น Linked List และใช้เวลา O(n) ทุก Operation\n\n**AVL Tree:** หลังทุก Insert/Delete จะตรวจ Balance Factor (ความสูงของ subtree ซ้าย − ขวา) ถ้าเกิน ±1 จะทำ Rotation เพื่อปรับสมดุล รับประกัน O(log n) เสมอ',
      timestamp: '2025-03-20T10:05:05Z',
    },
  ],
  'doc-003': [],
}

export const mockFlashcards = {
  'doc-001': [
    {
      cardId: 'card-001',
      front: 'Binary Search Tree (BST) คืออะไร?',
      back: 'โครงสร้างข้อมูลต้นไม้ที่ทุก Node มีคุณสมบัติ: ลูกซ้ายมีค่าน้อยกว่า Node ปัจจุบัน และลูกขวามีค่ามากกว่า ทำให้ค้นหาได้อย่างมีประสิทธิภาพ',
    },
    {
      cardId: 'card-002',
      front: 'Time Complexity ของการค้นหาใน BST ที่สมดุลคือ?',
      back: 'O(log n) — เพราะทุก Comparison ตัดครึ่งพื้นที่ค้นหา คล้าย Binary Search บน Array',
    },
    {
      cardId: 'card-003',
      front: 'Balance Factor ใน AVL Tree คืออะไร?',
      back: 'Balance Factor = Height(left subtree) − Height(right subtree) ค่าที่ยอมรับได้คือ -1, 0, หรือ 1 เท่านั้น ถ้าเกินต้องทำ Rotation',
    },
    {
      cardId: 'card-004',
      front: 'AVL Tree มี Rotation กี่ประเภท?',
      back: '4 ประเภท: LL Rotation, RR Rotation, LR Rotation และ RL Rotation แต่ละแบบใช้เมื่อเกิดความไม่สมดุลในทิศทางต่างกัน',
    },
    {
      cardId: 'card-005',
      front: 'In-order Traversal ของ BST ให้ผลลัพธ์เป็นอย่างไร?',
      back: 'ให้ข้อมูลเรียงลำดับจากน้อยไปมากเสมอ (Sorted Order) เพราะเยี่ยม Left → Root → Right',
    },
    {
      cardId: 'card-006',
      front: 'B-Tree เหมาะกับการใช้งานใด?',
      back: 'ระบบฐานข้อมูลและ File System ที่จัดเก็บข้อมูลบน Disk เพราะ Node หนึ่งมีลูกหลายตัวทำให้ Height ต่ำ ลด Disk I/O',
    },
    {
      cardId: 'card-007',
      front: 'การลบ Node ที่มีลูกสองตัวใน BST ทำอย่างไร?',
      back: 'หา In-order Successor (Node ที่มีค่าน้อยที่สุดใน right subtree) หรือ In-order Predecessor มาแทน Node ที่ลบ แล้วลบ Successor/Predecessor ออกจากตำแหน่งเดิม',
    },
  ],
  'doc-003': [
    {
      cardId: 'card-101',
      front: 'สูตร Integration by Parts คืออะไร?',
      back: '∫u dv = uv − ∫v du\n\nเลือก u ที่หาอนุพันธ์ได้ง่าย และ dv ที่ integrate ได้ง่าย (LIATE Rule)',
    },
    {
      cardId: 'card-102',
      front: 'เมื่อไหร่ใช้ Trigonometric Substitution?',
      back: '• √(a²−x²) → x = a sin θ\n• √(a²+x²) → x = a tan θ\n• √(x²−a²) → x = a sec θ',
    },
    {
      cardId: 'card-103',
      front: '∫sin²x dx = ?',
      back: 'x/2 − sin(2x)/4 + C\n\nได้จาก cos(2x) = 1 − 2sin²x → sin²x = (1 − cos 2x)/2',
    },
    {
      cardId: 'card-104',
      front: 'Partial Fractions ใช้เมื่อไหร่?',
      back: 'เมื่อ integrand เป็น rational function P(x)/Q(x) ที่ degree(P) < degree(Q) และ Q(x) แยกตัวประกอบได้ เพื่อเขียนเป็นผลบวกของ fractions ที่ง่ายขึ้น',
    },
  ],
}

export const mockAiReplies = [
  'ขอบคุณสำหรับคำถามครับ! จากเนื้อหาในเอกสาร...',
  'นั่นเป็นคำถามที่ดีมากเลยครับ ตามที่ระบุในเอกสาร...',
  'จากเนื้อหาที่ผมวิเคราะห์ไว้ สามารถอธิบายได้ว่า...',
  'ตอบตามเนื้อหาในเอกสาร: แนวคิดนี้เกี่ยวข้องกับ...',
]
