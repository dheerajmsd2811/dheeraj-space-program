export interface TestimonialRecord {
  id: string;
  code: string;
  author: string;
  role: string;
  company: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialRecord[] = [
  {
    id: 'chaital-shah',
    code: 'COMMS-01 · BUZZZCRAFT',
    author: 'Chaital Shah',
    role: 'CEO',
    company: 'Buzzzcraft',
    quote:
      'Working with Dheeraj was a game-changer for our online presence. His expertise and creativity transformed our website into a user-friendly, visually stunning platform that perfectly aligns with our brand. Exceptional work and timely delivery.',
  },
  {
    id: 'ashok-s',
    code: 'COMMS-02 · SHOPAMARKETING',
    author: 'Ashok S',
    role: 'WordPress Designer',
    company: 'Shopamarketing',
    quote:
      'Working alongside Dheeraj has been an absolute pleasure. His dedication and work ethic are truly commendable. Not only is Dheeraj a hard worker, but his creativity shines through in every task he undertakes—swiftly grasping new concepts and elevating our collective work.',
  },
  {
    id: 'bhargav',
    code: 'COMMS-03 · ABC TECH SOLUTIONS',
    author: 'Bhargav',
    role: 'Designer',
    company: 'ABC Tech Solutions',
    quote:
      'Dheeraj surpassed our expectations in web development. His attention to detail, problem-solving skills, and commitment to excellence resulted in a sleek, responsive website that truly represents the quality of our products.',
  },
];
